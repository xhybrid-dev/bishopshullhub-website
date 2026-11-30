import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import './youth-club-banner.css';

const tilt = (deg: number) => ({ '--r': `${deg}deg` }) as CSSProperties;

/**
 * Home page promo for the Youth Club, styled like /youth-club. The caller
 * supplies positioning plus the youthClubFontVars class (app/youth-club/fonts.ts).
 */
export default function YouthClubBanner({ className = '' }: { className?: string }) {
  return (
    <section className={className} aria-labelledby="yc-banner-title">
      <div className="yc-banner">
        <div className="ycb-float" aria-hidden="true">
          <span className="a">⚽</span>
          <span className="b">🏒</span>
          <span className="c">🎵</span>
        </div>

        <div className="ycb-text">
          <p className="ycb-eyebrow"><i aria-hidden="true" />Monthly · every 3rd Saturday</p>
          <h2 id="yc-banner-title">Youth Club <span className="ycb-tag">at the Hub</span></h2>
          <p className="ycb-blurb">Hang out with friends, music and games every month — and we need volunteers to keep it going!</p>
          <ul className="ycb-chips">
            <li style={tilt(-2)}><span aria-hidden="true">🎓</span>Years 6–10</li>
            <li className="blue" style={tilt(2)}><span aria-hidden="true">💷</span>Just £1 entry</li>
            <li className="pink" style={tilt(-1)}>
              <span aria-hidden="true">⚽</span>Foosball &amp; air hockey<span aria-hidden="true">🏒</span>
            </li>
          </ul>
        </div>

        <div className="ycb-cta">
          <span className="ycb-help"><span aria-hidden="true">⚠️</span>Volunteers needed</span>
          <Link className="ycb-btn" href="/youth-club">
            Find out more <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
