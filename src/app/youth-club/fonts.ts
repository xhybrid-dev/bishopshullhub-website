import localFont from 'next/font/local';

// Self-hosted for the same reason as the site fonts in app/layout.tsx: the
// App Hosting build fails if Google Fonts misbehaves. Latin subsets only
// (Google Fonts, SIL OFL).
const outfit = localFont({
  src: '../fonts/outfit-latin-variable.woff2',
  display: 'swap',
  variable: '--font-outfit',
  weight: '100 900',
});

const plusJakartaSans = localFont({
  src: '../fonts/plus-jakarta-sans-latin-variable.woff2',
  display: 'swap',
  variable: '--font-jakarta',
  weight: '200 800',
});

/** Put on a wrapper around the Youth Club page so .yc can use the fonts. */
export const youthClubFontVars = `${outfit.variable} ${plusJakartaSans.variable}`;
