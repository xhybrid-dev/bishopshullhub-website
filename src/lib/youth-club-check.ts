/**
 * Human check for the Youth Club contact address.
 *
 * The address is never sent to the browser up front (a mailto: link in the page
 * is what scrapers harvest). Instead the visitor answers a tiny sum and the
 * server only hands the address back if it checks out. This keeps drive-by
 * harvesters away; it is deliberately not meant to stop a determined, targeted
 * bot.
 *
 * Stateless: the question travels as a signed token (a.b.issuedAt.nonce.sig),
 * so nothing is stored when a check is issued. Two further guards:
 *  - a token is single-use (a wrong answer burns it, so each guess needs a
 *    fresh token) and expires after ten minutes;
 *  - answers that arrive faster than a person could read the question are refused.
 *
 * State is per-instance and in memory, like chat-rate-limit.ts: the backend runs
 * with maxInstances: 1, so that is exact today. The signing key is regenerated
 * on every start, which just means any check open across a restart comes back
 * "expired" and the visitor is handed a fresh one.
 */
import { createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';

export const CHECK_TTL_MS = 10 * 60 * 1000;
/** Quicker than this and it wasn't a person reading and typing. */
export const CHECK_MIN_SOLVE_MS = 1000;
export const ATTEMPT_WINDOW_MS = 10 * 60 * 1000;
export const ATTEMPT_MAX = 10;

const KEY = randomBytes(32);
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];

export interface Challenge {
  question: string;
  token: string;
}

export type CheckFailure = 'wrong' | 'fast' | 'expired' | 'invalid';
export type CheckResult = { ok: true } | { ok: false; reason: CheckFailure };

const sign = (body: string) => createHmac('sha256', KEY).update(body).digest('hex');

export function issueChallenge(now = Date.now()): Challenge {
  const a = randomInt(2, 10);
  const b = randomInt(2, 10);
  const body = `${a}.${b}.${now}.${randomBytes(6).toString('hex')}`;
  return { question: `What is ${WORDS[a]} plus ${WORDS[b]}?`, token: `${body}.${sign(body)}` };
}

// nonce -> expiry. Burned on first use so a solved token can't be replayed.
const spent = new Map<string, number>();

function prune(now: number) {
  for (const [nonce, expires] of spent) if (expires <= now) spent.delete(nonce);
}

export function verifyChallenge(token: unknown, answer: unknown, now = Date.now()): CheckResult {
  if (typeof token !== 'string' || typeof answer !== 'string' || token.length > 200 || answer.length > 20) {
    return { ok: false, reason: 'invalid' };
  }
  const parts = token.split('.');
  if (parts.length !== 5) return { ok: false, reason: 'invalid' };
  const [a, b, issued, nonce, sig] = parts;

  const expected = Buffer.from(sign(`${a}.${b}.${issued}.${nonce}`));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) {
    // Forged, or signed by an earlier run of the server.
    return { ok: false, reason: 'expired' };
  }

  const age = now - Number(issued);
  if (!(age >= 0) || age > CHECK_TTL_MS) return { ok: false, reason: 'expired' };

  prune(now);
  if (spent.has(nonce)) return { ok: false, reason: 'expired' };
  spent.set(nonce, now + CHECK_TTL_MS);

  if (age < CHECK_MIN_SOLVE_MS) return { ok: false, reason: 'fast' };
  if (!/^\s*\d{1,2}\s*$/.test(answer) || Number(answer) !== Number(a) + Number(b)) {
    return { ok: false, reason: 'wrong' };
  }
  return { ok: true };
}

// --- attempt limiting (per client, sliding window) ---
const attempts = new Map<string, number[]>();

/** Returns false once a client has used up its attempts for the window. */
export function allowAttempt(clientKey: string, now = Date.now()): boolean {
  const recent = (attempts.get(clientKey) ?? []).filter((t) => now - t < ATTEMPT_WINDOW_MS);
  if (recent.length >= ATTEMPT_MAX) {
    attempts.set(clientKey, recent);
    return false;
  }
  recent.push(now);
  attempts.set(clientKey, recent);
  if (attempts.size > 5000) {
    for (const [k, ts] of attempts) if (ts.every((t) => now - t >= ATTEMPT_WINDOW_MS)) attempts.delete(k);
  }
  return true;
}

/** Test helper. */
export function resetYouthClubCheck() {
  spent.clear();
  attempts.clear();
}
