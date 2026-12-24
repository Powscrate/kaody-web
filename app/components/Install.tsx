'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from './LocaleProvider';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './effects';
import { DownloadButton } from './Downloads';
import { apkFileName, isPlaceholderChecksum, siteConfig } from '../../site.config';

export function CopyButton({ value, labels, label }: { value: string; labels: { copy: string; copied: string }; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard API can be blocked (non-HTTPS) — fall back to a selection.
      const el = document.createElement('textarea');
      el.value = value;
      el.setAttribute('readonly', '');
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand('copy');
      } catch {
        /* ignore */
      }
      document.body.removeChild(el);
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2200);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[0.66rem] text-[#c8cede] transition-colors hover:border-[#ff7a1a]/40 hover:text-[#ffb37a]"
      aria-label={copied ? labels.copied : label}
    >
      {copied ? (
        <svg viewBox="0 0 24 24" className="size-3.5 text-[#3ddc84]" fill="none" aria-hidden="true">
          <path d="m4.5 12.5 5 5L19.5 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" aria-hidden="true">
          <rect x="9" y="9" width="11" height="11" rx="2.4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M15 6.5V5.8A2.8 2.8 0 0 0 12.2 3H5.8A2.8 2.8 0 0 0 3 5.8v6.4A2.8 2.8 0 0 0 5.8 15h.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )}
      <span aria-live="polite">{copied ? labels.copied : labels.copy}</span>
    </button>
  );
}

export function Install() {
  const { t } = useLocale();
  const { checksum } = t.install;

  return (
    <section id="install" aria-labelledby="install-title" className="section-y relative">
      <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <SectionHeading id="install-title" eyebrow={t.install.eyebrow} title={t.install.title} sub={t.install.sub} />

          <ol className="mt-9 space-y-3">
            {t.install.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 70} className="relative flex gap-4 rounded-xl border border-white/[0.07] bg-white/[0.012] p-4 sm:p-5">
                <span
                  className="grid size-8 shrink-0 place-items-center rounded-lg border border-[#ff7a1a]/30 bg-[#ff7a1a]/10 font-mono text-[0.78rem] font-semibold text-[#ff9a52]"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-mono text-[0.92rem] font-semibold tracking-tight text-[#eef0f5]">{step.title}</h3>
                  <p className="mt-1 text-[0.85rem] leading-relaxed text-[#8a93a6]">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <DownloadButton size="lg" withMeta source="install" />
            <a href="#faq" className="btn btn-ghost w-full py-4 sm:w-auto">
              {t.nav.faq}
              <svg viewBox="0 0 24 24" className="size-3.5 opacity-60" fill="none" aria-hidden="true">
                <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* Checksum + requirements */}
        <Reveal delay={120} className="flex flex-col gap-4">
          <div className="card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-mono text-[0.8rem] uppercase tracking-[0.12em] text-[#8a93a6]">{checksum.title}</h3>
              <span className="chip !text-[0.6rem]">{apkFileName}</span>
            </div>

            <div className="mt-4 rounded-lg border border-white/[0.08] bg-black/40 p-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#6f7789]">{checksum.label}</span>
                <CopyButton
                  value={siteConfig.sha256}
                  labels={{ copy: checksum.copy, copied: checksum.copied }}
                  label={t.a11y.copy}
                />
              </div>
              <code className="block break-all font-mono text-[0.68rem] leading-relaxed text-[#b7bfcf]">{siteConfig.sha256}</code>
            </div>

            {isPlaceholderChecksum && (
              <p className="mt-3 flex items-start gap-2 rounded-lg border border-[#ff7a1a]/20 bg-[#ff7a1a]/[0.06] px-3 py-2 text-[0.74rem] leading-relaxed text-[#ffb37a]">
                <svg viewBox="0 0 24 24" className="mt-px size-4 shrink-0" fill="none" aria-hidden="true">
                  <path d="M12 8.5v5M12 16.8v.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M10.3 3.9 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                {checksum.placeholder}
              </p>
            )}

            <p className="mt-3 font-mono text-[0.68rem] leading-relaxed text-[#6f7789]">{checksum.hint}</p>
          </div>

          <div className="card p-5 sm:p-6">
            <h3 className="font-mono text-[0.8rem] uppercase tracking-[0.12em] text-[#8a93a6]">{t.install.reqTitle}</h3>
            <ul className="mt-4 space-y-2.5">
              {t.install.reqs.map((req) => (
                <li key={req} className="flex items-start gap-2.5 text-[0.85rem] text-[#c8cede]">
                  <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0 text-[#3ddc84]" fill="none" aria-hidden="true">
                    <path d="m4.5 12.5 5 5L19.5 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {req}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
