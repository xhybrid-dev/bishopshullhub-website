/**
 * Youth Club contact human-check tests.
 *
 * What matters: a person who answers correctly is let through, and the usual
 * ways a script would cheat are not. Run with: npm run test:youth-check
 */
import {
  ATTEMPT_MAX,
  CHECK_MIN_SOLVE_MS,
  CHECK_TTL_MS,
  allowAttempt,
  issueChallenge,
  resetYouthClubCheck,
  verifyChallenge,
} from '../src/lib/youth-club-check';

const results: Array<[boolean, string, string]> = [];
const check = (name: string, cond: unknown, detail = '') => results.push([!!cond, name, detail]);

const SEC = 1000;
const MIN = 60 * SEC;
const sumOf = (token: string) => {
  const [a, b] = token.split('.');
  return String(Number(a) + Number(b));
};
const fresh = (t: number) => {
  resetYouthClubCheck();
  return issueChallenge(t);
};

// --- the happy path ---
{
  const t = 1_000_000;
  const c = fresh(t);
  check('question is a sum in words', /^What is \w+ plus \w+\?$/.test(c.question), c.question);
  check('correct answer after a human pause is accepted', verifyChallenge(c.token, sumOf(c.token), t + 4 * SEC).ok);
}
{
  const t = 1_000_000;
  const c = fresh(t);
  check('answer with stray spaces is accepted', verifyChallenge(c.token, `  ${sumOf(c.token)} `, t + 4 * SEC).ok);
}

// --- wrong answers ---
{
  const t = 1_000_000;
  const c = fresh(t);
  const wrong = String(Number(sumOf(c.token)) + 1);
  const r = verifyChallenge(c.token, wrong, t + 4 * SEC);
  check('wrong answer is refused', !r.ok && r.reason === 'wrong', JSON.stringify(r));
}
for (const junk of ['', 'abc', '1e1', '-5', '0x10', '11 12', '999']) {
  const t = 1_000_000;
  const c = fresh(t); // a fresh token each time, so the answer itself is what's tested
  const r = verifyChallenge(c.token, junk, t + 4 * SEC);
  check(`junk answer "${junk}" is refused as wrong`, !r.ok && r.reason === 'wrong', JSON.stringify(r));
}
{
  const t = 1_000_000;
  const c = fresh(t);
  check('non-string inputs are refused', !verifyChallenge(undefined, '5', t + 4 * SEC).ok && !verifyChallenge(c.token, 5 as unknown, t + 4 * SEC).ok);
}

// --- script behaviour ---
{
  const t = 1_000_000;
  const c = fresh(t);
  const r = verifyChallenge(c.token, sumOf(c.token), t + CHECK_MIN_SOLVE_MS - 100);
  check('an instant answer is refused as too fast', !r.ok && r.reason === 'fast', JSON.stringify(r));
}
{
  const t = 1_000_000;
  const c = fresh(t);
  const first = verifyChallenge(c.token, sumOf(c.token), t + 4 * SEC);
  const replay = verifyChallenge(c.token, sumOf(c.token), t + 5 * SEC);
  check('a solved token cannot be replayed', first.ok && !replay.ok && replay.reason === 'expired', JSON.stringify(replay));
}
{
  const t = 1_000_000;
  const c = fresh(t);
  verifyChallenge(c.token, '0', t + 4 * SEC); // wrong guess burns the token
  const retry = verifyChallenge(c.token, sumOf(c.token), t + 5 * SEC);
  check('a wrong guess burns the token (no brute-forcing one question)', !retry.ok, JSON.stringify(retry));
}
{
  const t = 1_000_000;
  const c = fresh(t);
  const r = verifyChallenge(c.token, sumOf(c.token), t + CHECK_TTL_MS + SEC);
  check('an old token expires', !r.ok && r.reason === 'expired', JSON.stringify(r));
}
{
  const t = 1_000_000;
  const c = fresh(t);
  // Rewrite the question to 0 + 0 without re-signing it.
  const [, , issued, nonce, sig] = c.token.split('.');
  const forged = `0.0.${issued}.${nonce}.${sig}`;
  const r = verifyChallenge(forged, '0', t + 4 * SEC);
  check('a token with an edited question is refused', !r.ok, JSON.stringify(r));
}
{
  const t = 1_000_000;
  const c = fresh(t);
  const r = verifyChallenge(c.token.slice(0, -4) + 'beef', sumOf(c.token), t + 4 * SEC);
  check('a token with a damaged signature is refused', !r.ok, JSON.stringify(r));
}
{
  const t = 1_000_000;
  fresh(t);
  const r = verifyChallenge('garbage', '5', t + 4 * SEC);
  check('a malformed token is refused', !r.ok && r.reason === 'invalid', JSON.stringify(r));
}
{
  const t = 1_000_000;
  const a = issueChallenge(t);
  const b = issueChallenge(t);
  check('every challenge is unique', a.token !== b.token);
}

// --- attempt limiting ---
{
  resetYouthClubCheck();
  const t = 5_000_000;
  let allowed = 0;
  for (let i = 0; i < ATTEMPT_MAX + 5; i++) if (allowAttempt('9.9.9.9', t + i * SEC)) allowed++;
  check('attempts are capped per client', allowed === ATTEMPT_MAX, `allowed=${allowed}`);
  check('other clients are unaffected', allowAttempt('8.8.8.8', t));
  check('the cap lifts once the window passes', allowAttempt('9.9.9.9', t + 11 * MIN));
}
{
  resetYouthClubCheck();
  const t = 5_000_000;
  let blocked = 0;
  for (let i = 0; i < 4; i++) if (!allowAttempt('7.7.7.7', t + i * 20 * SEC)) blocked++;
  check('a few honest typos never lock a person out', blocked === 0);
}

// --- report ---
let failed = 0;
for (const [ok, name, detail] of results) {
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail ? `  (${detail})` : ''}`);
}
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
