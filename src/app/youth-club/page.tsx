import type { Metadata } from 'next';
import YouthClub from '@/components/youth-club/YouthClub';
import { youthClubFontVars } from './fonts';

// Absolute on purpose: relative URLs here would resolve against metadataBase in
// app/layout.tsx, which still points at the old bhhub.co.uk domain.
const SITE = 'https://bishopshullhub.co.uk';

export const metadata: Metadata = {
  title: 'Youth Club at the Hub | Bishops Hull Hub',
  description:
    'Monthly Youth Club at Bishops Hull Hub for Years 6–10: friends, music, foosball and air hockey for just £1. Come along, or help us keep it running!',
  alternates: { canonical: `${SITE}/youth-club` },
  openGraph: {
    title: 'Youth Club at the Hub | Bishops Hull Hub',
    description:
      'Years 6–10, just £1 entry. We need your help to keep this much-loved space for local young people going. Please share!',
    url: `${SITE}/youth-club`,
    siteName: 'Bishops Hull Hub',
    locale: 'en_GB',
    type: 'website',
    // A page-level openGraph replaces the layout's wholesale, which drops the
    // site-wide share image — point at it again so shares aren't image-less.
    images: [
      {
        url: `${SITE}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: 'Bishops Hull Hub — Community Hub & Village Hall',
      },
    ],
  },
};

export default function YouthClubPage() {
  return (
    <div className={youthClubFontVars}>
      <YouthClub />
    </div>
  );
}
