'use client';

import { useEffect, useState } from 'react';
import { useLocale } from './LocaleProvider';
import { useReducedMotion } from './effects';
import { fetchDownloadCount } from '../lib/analytics';

const COUNT_UP_MS = 1100;

/**
 * Social-proof badge under the hero CTA: live count fetched at runtime from
 * Supabase (aggregate only) plus the pre-tracking baseline. It counts up once
 * when it appears, keeps a reserved slot while loading, and stays hidden if
 * the RPC is unavailable — never a fake or zero count.
 */
export function DownloadCount() {
  const { locale, t } = useLocale();
  const reduced = useReducedMotion();
  const [count, setCount] = useState<number | null>(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    let alive = true;
    fetchDownloadCount().then((value) => {
      if (alive && value !== null) setCount(value);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (count === null) return;
    if (reduced) {
      setShown(count);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / COUNT_UP_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      setShown(Math.round(count * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [count, reduced]);

  if (count === null) return <div className="mt-3 h-10" aria-hidden="true" />;

  const format = new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US');
  const total = format.format(count);

  return (
    <p className="mt-3 flex h-10 items-center">
      <span className="count-badge">
        <span className="sr-only">
          {total} {t.hero.downloads}
        </span>
        <span className="count-badge-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-[15px]" fill="none">
            <path d="M12 3.8v10.4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path d="m7.7 10.3 4.3 4.3 4.3-4.3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5 19.2h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </span>
        <span className="count-badge-text" aria-hidden="true">
          <span className="count-badge-number">{format.format(shown)}</span>
          <span className="count-badge-label">{t.hero.downloads}</span>
        </span>
        <span className="count-badge-live" aria-hidden="true">
          <span className="count-badge-dot" />
          <span className="count-badge-live-label">{t.hero.live}</span>
        </span>
      </span>
    </p>
  );
}
