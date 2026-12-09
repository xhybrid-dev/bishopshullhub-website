import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import './hundred-club-banner.css';

const tilt = (deg: number) => ({ '--r': `${deg}deg` }) as CSSProperties;

/**
 * Home page promo for the 100 Club, the "B" half of the home page banner
 * rotation (see PromoBannerRotator). Same shape as YouthClubBanner but in the
 * green-and-gold of the 100 Club poster. The caller supplies positioning plus
 * the youthClubFontVars class (app/youth-club/fonts.ts).
 */
export default function HundredClubBanner({ className = '' }: { className?: string }) {
  return (
    <section className={className} aria-labelledby="hc-banner-title">
      <div className="hc-banner">
        <div className="hcb-float" aria-hidden="true">
          <span className="a">🎟️</span>
          <span className="b">🌿</span>
          <span className="c">🎁</span>
        </div>

        <div className="hcb-text">
          <p className="hcb-eyebrow"><i aria-hidden="true" />Monthly draw · 3 winners every month</p>
          <h2 id="hc-banner-title">100 Club <span className="hcb-tag">at the Hub</span></h2>
          <p className="hcb-blurb">Support our village and win great prizes — every £2 helps raise funds for a Sensory Trail in Bishops Hull.</p>
          <ul className="hcb-chips">
            <li style={tilt(-2)}><span aria-hidden="true">💷</span>Just £2 a month</li>
            <li className="gold" style={tilt(2)}><span aria-hidden="true">🎟️</span>3 prizes monthly</li>
            <li className="leaf" style={tilt(-1)}><span aria-hidden="true">🌿</span>Funds our Sensory Trail</li>
          </ul>
        </div>

        <div className="hcb-cta">
          <span className="hcb-help">Over 16s only</span>
          <Link className="hcb-btn" href="/100-club">
            Join today <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
