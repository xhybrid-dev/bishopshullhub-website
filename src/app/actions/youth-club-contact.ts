'use server';

import { headers } from 'next/headers';
import {
  allowAttempt,
  issueChallenge,
  verifyChallenge,
  type Challenge,
  type CheckFailure,
} from '@/lib/youth-club-check';

// The Youth Club contact. It lives only here, on the server, and is handed out
// after the human check below — never import it into client code. To switch to
// a shared Hub address later (e.g. a forwarding alias), change it here only.
const YOUTH_CLUB_EMAIL = 'claire.plumbly@hotmail.co.uk';

export type RevealResult =
  | { ok: true; email: string }
  | { ok: false; reason: CheckFailure | 'limited' };

async function clientKey(): Promise<string | null> {
  const h = await headers();
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || null;
}

/** A fresh "what is x plus y" question for the visitor. */
export async function getYouthClubCheck(): Promise<Challenge> {
  return issueChallenge();
}

/**
 * Release the address if the answer is right. `trap` is a hidden form field a
 * person never sees, so anything in it means a script filled the form in.
 */
export async function revealYouthClubEmail(token: string, answer: string, trap: string): Promise<RevealResult> {
  if (typeof trap === 'string' && trap.length > 0) return { ok: false, reason: 'wrong' };

  const key = await clientKey();
  if (key && !allowAttempt(key)) return { ok: false, reason: 'limited' };

  const result = verifyChallenge(token, answer);
  return result.ok ? { ok: true, email: YOUTH_CLUB_EMAIL } : result;
}
