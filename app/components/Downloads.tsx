'use client';

import { useLocale } from './LocaleProvider';
import { Magnetic } from './effects';
import { getDownloadUrl, siteConfig } from '../../site.config';
import { trackDownload } from '../lib/analytics';

function DownloadGlyph({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M12 3.5v11" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="m7.6 10.4 4.4 4.4 4.4-4.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.5 17.2v1.5a1.8 1.8 0 0 0 1.8 1.8h11.4a1.8 1.8 0 0 0 1.8-1.8v-1.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export const DownloadIcon = DownloadGlyph;

type Props = {
  /** Label override; defaults to the hero CTA copy. */
  children?: React.ReactNode;
  className?: string;
  size?: 'md' | 'lg' | 'xl';
  /** Shows the file name / version under the label. */
  withMeta?: boolean;
  id?: string;
  /** Where the click came from, shown in the analytics dashboard. */
  source?: string;
};

/**
 * Primary download button. Magnetic on pointer devices, honest about the
 * file name on mobile, and driven entirely by site.config.ts.
 */
export function DownloadButton({ children, className = '', size = 'md', withMeta = false, id, source = 'button' }: Props) {
  const { t } = useLocale();
  const sizes = {
    md: 'text-[0.95rem] px-5 py-3.5',
    lg: 'text-base px-6 py-4',
    xl: 'text-base sm:text-lg px-7 py-4.5 w-full sm:w-auto',
  } as const;

  return (
    <Magnetic strength={size === 'xl' ? 0.12 : 0.18} className="inline-flex w-full sm:w-auto">
      <a
        id={id}
        href={getDownloadUrl()}
        download
        onClick={() => trackDownload(source)}
        className={`btn btn-primary group ${sizes[size]} ${className}`}
        data-analytics="download-apk"
      >
        <DownloadGlyph className={size === 'md' ? 'size-4' : 'size-5'} />
        <span className="flex flex-col items-start leading-tight">
          <span>{children ?? `${t.hero.download} (v${siteConfig.version})`}</span>
          {withMeta && (
            <span className="text-[0.66rem] font-medium tracking-wide opacity-70">
              {siteConfig.fileSize} · Android {siteConfig.minAndroid}+
            </span>
          )}
        </span>
      </a>
    </Magnetic>
  );
}
