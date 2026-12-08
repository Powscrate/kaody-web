'use client';

import { useLocale } from './LocaleProvider';
import { Reveal } from './effects';
import { DownloadButton } from './Downloads';
import { GithubLink } from './GithubLink';
import { Logo } from './Logo';

export function FinalCTA() {
  const { t } = useLocale();

  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden py-[clamp(4.5rem,9vw,8rem)]">
      <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="glow-orb left-1/2 top-1/2 h-[28rem] w-[42rem] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 bg-[#ff7a1a]/[0.16]"
      />

      <div className="wrap relative">
        <Reveal className="relative overflow-hidden rounded-[1.5rem] border border-[#ff7a1a]/25 bg-[linear-gradient(160deg,#1b1410_0%,#12151c_45%,#0e1116_100%)] px-6 py-12 text-center shadow-[0_40px_120px_-40px_rgba(255,122,26,0.5)] sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff7a1a] to-transparent opacity-70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full bg-[#ff7a1a]/10 blur-2xl"
          />

          <div className="mx-auto mb-6 flex w-fit items-center justify-center">
            <Logo size={56} detailed title="Kaody" />
          </div>

          <h2 id="cta-title" className="font-mono text-[clamp(1.8rem,4.4vw,2.9rem)] font-bold leading-tight tracking-tight text-[#f3f5f9]">
            {t.cta.title}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[0.95rem] text-[#9aa3b5]">{t.cta.sub}</p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <DownloadButton size="xl" className="!py-5 !text-base sm:!text-lg">
              {t.cta.button}
            </DownloadButton>
            <GithubLink className="btn btn-ghost w-full py-5 sm:w-auto" label={t.cta.github} />
          </div>

          <p className="mt-6 font-mono text-[0.7rem] tracking-wide text-[#6f7789]">{t.cta.meta}</p>
        </Reveal>
      </div>
    </section>
  );
}
