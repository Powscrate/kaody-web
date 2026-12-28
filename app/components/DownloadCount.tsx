'use client';

import { useEffect, useState } from 'react';
import { useLocale } from './LocaleProvider';
import { fetchDownloadCount } from '../lib/analytics';

/**
 * Small social-proof badge under the hero CTA. The number is fetched at
 * runtime from Supabase (total only) plus the pre-tracking baseline, so it
 * stays current without a rebuild. While loading — or if the RPC is missing —
 * it holds its height and shows nothing rather than a fake or zero count.
 */
export function DownloadCount() {
  const { locale, t } = useLocale();
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    fetchDownloadCount().then((value) => {
      if (alive && value !== null) setCount(value);
    });
    return () => {
      alive = false;
    };
  }, []);

  if (count === null) return <div className="mt-3 h-7" aria-hidden="true" />;

  const formatted = new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US').format(count);

  return (
    <p className="mt-3 flex h-7 items-center">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[0.7rem] leading-none text-[#8a93a6]">
        <svg viewBox="0 0 24 24" className="size-3.5 text-[#ff9a52]" fill="none" aria-hidden="true">
          <path d="M12 3.5v11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="m7.6 10.4 4.4 4.4 4.4-4.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 18.6h15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span>
          <span className="font-semibold text-[#e6e8ee]">{formatted}</span> {t.hero.downloads}
        </span>
      </span>
    </p>
  );
}
