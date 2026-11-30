"use client";

import { toast } from '@/hooks/use-toast';

const EMAIL = 'claire.plumbly@hotmail.co.uk';
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('Youth Club at the Hub – interested in attending or helping')}`;
const SHARE_TEXT =
  `Youth Club at the Hub (Bishops Hull Hub) — Monthly on the 3rd Saturday for Years 6–10! Hang out with friends, music, foosball & air hockey for just £1 entry. We also need volunteers on the 3rd Saturday to help keep it running! Email ${EMAIL}`;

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

export default function YouthClubCta() {
  const copyEmail = async () => {
    const ok = await copyText(EMAIL);
    say(ok ? 'Email copied ✅' : `Email: ${EMAIL}`);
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
      <a className="btn" href={MAILTO}>
        <span aria-hidden="true">💌</span>
        <span>Interested in attending or helping</span>
      </a>
      <div className="mailrow">
        <div>
          <small>Direct email</small>
          <a className="mail" href={MAILTO}>{EMAIL}</a>
        </div>
        <button type="button" className="copy" onClick={copyEmail} aria-label={`Copy email address ${EMAIL}`}>
          Copy email
        </button>
      </div>
      <button type="button" className="share" onClick={share}>
        Share Youth Club details <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
