'use client';

import { useEffect, useState } from 'react';
import { useLocale } from './LocaleProvider';
import { DownloadIcon } from './Downloads';
import { getDownloadUrl, siteConfig } from '../../site.config';
import { trackDownload } from '../lib/analytics';

/**
 * On phones the CTA must never be more than a thumb away: a compact bar slides
 * in once the hero button scrolls out of view and retracts in the footer.
 */
export function MobileDownloadBar() {
  const { t } = useLocale();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroCta = document.getElementById('hero-cta');
      const footer = document.querySelector('footer');
      // Appear once the hero CTA has scrolled past (so the two never stack) …
      const pastHero = heroCta ? heroCta.getBoundingClientRect().bottom < 0 : window.scrollY > 700;
      // … and retract at the final CTA band + footer, which carry their own buttons.
      const ctaBand = document.querySelector('section[aria-labelledby="cta-title"]');
      const nearEnd = (ctaBand?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.9 ||
        (footer?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.95;
      setShow(pastHero && !nearEnd);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0b0d12]/92 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl transition-transform duration-300 lg:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
      // Screen readers ignore the bar while it is off screen.
      aria-hidden={!show}
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate font-mono text-[0.7rem] text-[#c8cede]">Kaody {siteConfig.version}</p>
          <p className="truncate font-mono text-[0.6rem] text-[#6f7789]">
            {siteConfig.fileSize} · Android {siteConfig.minAndroid}+
          </p>
        </div>
        <a
          href={getDownloadUrl()}
          download
          onClick={() => trackDownload('mobile_bar')}
          tabIndex={show ? 0 : -1}
          className="btn btn-primary shrink-0 !rounded-lg px-4 py-3 text-[0.85rem]"
        >
          <DownloadIcon className="size-4" />
          {t.hero.download}
        </a>
      </div>
    </div>
  );
}
