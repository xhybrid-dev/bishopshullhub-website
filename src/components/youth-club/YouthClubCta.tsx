"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { toast } from '@/hooks/use-toast';
import { getYouthClubCheck, revealYouthClubEmail } from '@/app/actions/youth-club-contact';

// The address itself is deliberately not in this file (or anywhere in the page):
// it is fetched from the server once the visitor passes a quick human check, so
// scrapers reading the HTML or JavaScript never see it. See actions/youth-club-contact.ts.
const SUBJECT = encodeURIComponent('Youth Club at the Hub – interested in attending or helping');
const SHARE_TEXT =
  'Youth Club at the Hub (Bishops Hull Hub) — Monthly on the 3rd Saturday for Years 6–10! Hang out with friends, music, foosball & air hockey for just £1 entry. We also need volunteers on the 3rd Saturday to help keep it running!';

// Matches the yellow "sticker" look of the page. The site Toaster supplies the
// positioning, so it stays clear of the mobile "Book Now" button.
const TOAST_CLASS =
  'justify-center rounded-full border-2 border-[#0d0d0d] bg-[#fffc00] px-5 py-3 text-[#0d0d0d] shadow-[0_4px_0_0_rgba(13,13,13,.92)]';

function say(title: string) {
  toast({ title, duration: 2800, className: TOAST_CLASS });
}

function fallbackCopy(text: string): boolean {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;top:-9999px;left:-9999px';
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fall through to the legacy path
    }
  }
  return fallbackCopy(text);
}

type Phase = 'idle' | 'loading' | 'asking' | 'checking' | 'revealed';
type Challenge = Awaited<ReturnType<typeof getYouthClubCheck>>;

const RETRY_NOTE = {
  wrong: 'Not quite — here’s a new one to try.',
  fast: 'That was quick! Please try again.',
  expired: 'That check timed out — here’s a fresh one.',
  invalid: 'Something went wrong — here’s a fresh one.',
} as const;

export default function YouthClubCta() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [answer, setAnswer] = useState('');
  const [trap, setTrap] = useState('');
  const [note, setNote] = useState('');
  const [email, setEmail] = useState<string | null>(null);
  const answerRef = useRef<HTMLInputElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  const open = phase === 'loading' || phase === 'asking' || phase === 'checking';
  const mailto = email ? `mailto:${email}?subject=${SUBJECT}` : undefined;

  // Put the cursor in the answer box when a question arrives, and move focus to
  // the mail link once it appears (the button that was pressed disappears).
  useEffect(() => {
    if (phase === 'asking') answerRef.current?.focus();
    if (phase === 'revealed') linkRef.current?.focus();
  }, [phase, challenge]);

  const loadCheck = async (message = '') => {
    setPhase('loading');
    setNote(message);
    setAnswer('');
    try {
      setChallenge(await getYouthClubCheck());
      setPhase('asking');
    } catch {
      setPhase('idle');
      setNote('');
      say('Sorry, something went wrong — please try again');
    }
  };

  const startCheck = () => {
    if (phase === 'idle') void loadCheck();
  };

  const cancel = () => {
    setPhase('idle');
    setChallenge(null);
    setNote('');
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (phase !== 'asking' || !challenge || !answer.trim()) return;
    setPhase('checking');
    try {
      const res = await revealYouthClubEmail(challenge.token, answer, trap);
      if (res.ok) {
        setEmail(res.email);
        setChallenge(null);
        setNote('');
        setPhase('revealed');
      } else if (res.reason === 'limited') {
        cancel();
        say('Too many tries — please wait a few minutes');
      } else {
        await loadCheck(RETRY_NOTE[res.reason]);
      }
    } catch {
      setPhase('asking');
      setNote('Something went wrong — please try again.');
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') cancel();
  };

  const copyEmail = async () => {
    if (!email) return;
    const ok = await copyText(email);
    say(ok ? 'Email copied ✅' : `Email: ${email}`);
  };

  const share = async () => {
    // Drop any query string / hash (e.g. Facebook's fbclid) from the shared link.
    const url = `${window.location.origin}${window.location.pathname}`;

    const viaClipboard = async () => {
      const ok = await copyText(`${SHARE_TEXT} ${url}`);
      say(ok ? 'Details copied — paste to share ✅' : 'Please share with friends & neighbours 🙏💙');
    };

    if (navigator.share) {
      try {
        await navigator.share({ title: 'Youth Club at the Hub — Bishops Hull Hub', text: SHARE_TEXT, url });
        say('Thanks for sharing! 🙏💙');
      } catch (e) {
        // Cancelling the share sheet isn't an error worth reacting to.
        if (!(e instanceof DOMException && e.name === 'AbortError')) await viaClipboard();
      }
    } else {
      await viaClipboard();
    }
  };

  return (
    <div className="cta">
      <span className="lab">Get in touch</span>

      {mailto ? (
        <a ref={linkRef} className="btn" href={mailto}>
          <span aria-hidden="true">💌</span>
          <span>Interested in attending or helping</span>
        </a>
      ) : (
        <button
          type="button"
          className="btn"
          onClick={startCheck}
          aria-expanded={open}
          aria-controls="yc-check"
        >
          <span aria-hidden="true">💌</span>
          <span>Interested in attending or helping</span>
        </button>
      )}

      {open && (
        <form id="yc-check" className="check" onSubmit={submit} onKeyDown={onKeyDown} aria-busy={phase !== 'asking'}>
          {phase === 'asking' || phase === 'checking' ? (
            <>
              <label className="q" htmlFor="yc-answer">{challenge?.question}</label>
              <span className="hint">A quick check to keep spam away — type the answer as a number.</span>
              <div className="row">
                <input
                  ref={answerRef}
                  id="yc-answer"
                  className="ans"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={2}
                  autoComplete="off"
                  placeholder="Answer"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  disabled={phase === 'checking'}
                  required
                />
                {/* Honeypot: invisible to people, so only a script fills it in. */}
                <input
                  className="hp"
                  type="text"
                  name="yc_trap"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                />
                <button type="submit" className="go" disabled={phase === 'checking' || !answer.trim()}>
                  {phase === 'checking' ? 'Checking…' : 'Check'}
                </button>
              </div>
            </>
          ) : (
            <span className="q" role="status">Getting a quick question…</span>
          )}
          {note && <p className="note" role="alert">{note}</p>}
          <button type="button" className="cancel" onClick={cancel}>Cancel</button>
        </form>
      )}

      {phase === 'revealed' && (
        <p className="ok" role="status">Thanks! Tap the button above to open your email app, or copy the address below.</p>
      )}

      <div className="mailrow">
        <div>
          <small>Direct email</small>
          {mailto ? (
            <a className="mail" href={mailto}>{email}</a>
          ) : (
            <span className="mail-hidden">Hidden to keep spam away</span>
          )}
        </div>
        {mailto ? (
          <button type="button" className="copy" onClick={copyEmail} aria-label="Copy email address">
            Copy email
          </button>
        ) : (
          <button type="button" className="copy" onClick={startCheck} aria-expanded={open} aria-controls="yc-check">
            Show email
          </button>
        )}
      </div>

      <button type="button" className="share" onClick={share}>
        Share Youth Club details <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
