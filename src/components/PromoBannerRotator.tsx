'use client';

import { useEffect, useState } from 'react';
import YouthClubBanner from '@/components/youth-club/YouthClubBanner';
import HundredClubBanner from '@/components/hundred-club/HundredClubBanner';

type Promo = 'youth' | 'club';

const LAST_VISIT_KEY = 'bhh-home-promo-last';
const THIS_VISIT_KEY = 'bhh-home-promo-current';

const isPromo = (v: string | null): v is Promo => v === 'youth' || v === 'club';

/**
 * Picks which promo to show for this visit. A visit is a browser session
 * (sessionStorage), so reloads and navigating back home keep the same banner;
 * a returning visitor gets the other banner to the one they saw last time
 * (localStorage), and a brand-new visitor gets a random one. If storage is
 * unavailable it just falls back to a random pick.
 */
function choosePromo(): Promo {
  try {
    const current = sessionStorage.getItem(THIS_VISIT_KEY);
    if (isPromo(current)) return current;

    const last = localStorage.getItem(LAST_VISIT_KEY);
    const next: Promo = isPromo(last)
      ? last === 'youth' ? 'club' : 'youth'
      : Math.random() < 0.5 ? 'youth' : 'club';

    sessionStorage.setItem(THIS_VISIT_KEY, next);
    localStorage.setItem(LAST_VISIT_KEY, next);
    return next;
  } catch {
    return Math.random() < 0.5 ? 'youth' : 'club';
  }
}

/**
 * Home page A/B promo: alternates the Youth Club and 100 Club banners between
 * visits. The choice needs browser storage, so the server renders an empty slot
 * of roughly banner height (no layout jump) and the banner fades in on mount.
 */
export default function PromoBannerRotator({ className = '' }: { className?: string }) {
  const [promo, setPromo] = useState<Promo | null>(null);

  useEffect(() => {
    setPromo(choosePromo());
  }, []);

  if (!promo) {
    return <div className={className} aria-hidden="true"><div className="mx-auto max-w-4xl min-h-[15rem] sm:min-h-[11.5rem]" /></div>;
  }

  const Banner = promo === 'youth' ? YouthClubBanner : HundredClubBanner;
  return <Banner className={`${className} animate-in fade-in duration-500`} />;
}
