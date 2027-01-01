'use client';

import { LocaleProvider, useLocale } from './LocaleProvider';
import { Nav } from './Nav';
import { Hero } from './Hero';
import { TrustStrip } from './TrustStrip';
import { Features } from './Features';
import { GitFlow } from './GitFlow';
import { Agents } from './Agents';
import { Screens } from './Screens';
import { Install } from './Install';
import { Security } from './Security';
import { FAQ } from './FAQ';
import { Support } from './Support';
import { FinalCTA } from './FinalCTA';
import { Footer } from './Footer';
import { MobileDownloadBar } from './MobileDownloadBar';

function SkipLink() {
  const { t } = useLocale();
  return (
    <a
      href="#main"
      className="sr-only z-[60] rounded-md bg-[#ff7a1a] px-4 py-2 font-mono text-sm font-semibold text-[#190b02] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      {t.a11y.skip}
    </a>
  );
}

export function LandingPage() {
  return (
    <LocaleProvider>
      <SkipLink />
      <Nav />
      <main id="main">
        <Hero />
        <TrustStrip />
        <Features />
        <GitFlow />
        <Agents />
        <Screens />
        <Install />
        <Security />
        <FAQ />
        <Support />
        <FinalCTA />
      </main>
      <Footer />
      <MobileDownloadBar />
    </LocaleProvider>
  );
}
