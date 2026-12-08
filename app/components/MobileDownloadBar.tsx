'use client';

import { useEffect, useState } from 'react';
import { useLocale } from './LocaleProvider';
import { DownloadIcon } from './Downloads';
import { downloadUrl, siteConfig } from '../../site.config';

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
      // Only appear once the header CTA has also scrolled away, so the two never stack.
      const pastHero = heroCta ? heroCta.getBoundingClientRect().bottom < -40 : window.scrollY > 700;
      const atFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight * 0.92 : false;
      setShow(pastHero && !atFooter);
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
          href={downloadUrl}
          download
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
