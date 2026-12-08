'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from './LocaleProvider';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './effects';
import { asset } from '../lib/site';

/** Steps advance when scrolled into view, and on tap, so it also works on touch. */
export function GitFlow() {
  const { t } = useLocale();
  const [active, setActive] = useState(-1);
  const [paused, setPaused] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce || !('IntersectionObserver' in window)) {
      setActive(2);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setActive(0);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Cascade the three steps.
  useEffect(() => {
    if (active < 0 || active >= 2 || paused) return;
    const timer = setTimeout(() => setActive((a) => a + 1), 1100);
    return () => clearTimeout(timer);
  }, [active, paused]);

  return (
    <section id="git" aria-labelledby="git-title" className="section-y relative overflow-hidden border-y border-white/[0.05] bg-[#090b10]">
      <div
        aria-hidden="true"
        className="glow-orb -left-24 top-1/4 h-80 w-80 bg-[#ff7a1a]/[0.08]"
      />
      <div className="wrap relative grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
        <div>
          <SectionHeading id="git-title" eyebrow={t.git.eyebrow} title={t.git.title} sub={t.git.sub} />

          <ol ref={listRef} className="mt-10 space-y-3">
            {t.git.steps.map((step, i) => {
              const isActive = i <= active;
              const isCurrent = i === active;
              return (
                <Reveal as="li" key={step.title} delay={i * 80}>
                  <button
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setActive(i);
                    }}
                    aria-pressed={isCurrent}
                    className={`group relative flex w-full gap-4 rounded-xl border p-4 text-left transition-all duration-500 sm:p-5 ${
                      isActive
                        ? 'border-[#ff7a1a]/25 bg-[#ff7a1a]/[0.045]'
                        : 'border-white/[0.07] bg-white/[0.012] hover:border-white/15'
                    }`}
                  >
                    {/* step number / check */}
                    <span
                      className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-lg border font-mono text-[0.8rem] font-semibold transition-colors duration-500 ${
                        isActive
                          ? 'border-[#3ddc84]/40 bg-[#3ddc84]/15 text-[#3ddc84]'
                          : 'border-white/10 bg-white/[0.03] text-[#8a93a6]'
                      }`}
                      aria-hidden="true"
                    >
                      {isActive ? (
                        <svg viewBox="0 0 24 24" className="size-4" fill="none">
                          <path d="m5 12.5 4.5 4.3L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : (
                        i + 1
                      )}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[0.95rem] font-semibold tracking-tight text-[#eef0f5]">
                          {step.title}
                        </span>
                        {i === 2 && isActive && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#3ddc84]/30 bg-[#3ddc84]/10 px-2 py-0.5 font-mono text-[0.6rem] text-[#3ddc84]">
                            <span className="size-1.5 rounded-full bg-[#3ddc84]" aria-hidden="true" />
                            {t.git.connected}
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-[0.85rem] leading-relaxed text-[#8a93a6]">{step.desc}</span>
                      <span
                        className={`mt-2.5 inline-flex items-center gap-1.5 rounded border px-2 py-1 font-mono text-[0.66rem] transition-opacity duration-500 ${
                          isActive ? 'border-[#ff7a1a]/25 bg-[#ff7a1a]/[0.08] text-[#ffb37a] opacity-100' : 'border-white/10 text-[#6b7487] opacity-70'
                        }`}
                      >
                        <span className="text-[#ff7a1a]" aria-hidden="true">
                          $
                        </span>
                        {step.code}
                      </span>
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </ol>

          <Reveal as="p" delay={120} className="mt-5 flex items-center gap-2 font-mono text-[0.7rem] text-[#6f7789]">
            <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-[#3ddc84]" fill="none" aria-hidden="true">
              <path d="M12 3 4.5 6.2v5.4c0 4.5 3.1 8.4 7.5 9.4 4.4-1 7.5-4.9 7.5-9.4V6.2L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="m8.8 12 2.2 2.2 4.2-4.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t.git.note}
          </Reveal>
        </div>

        {/* Phone */}
        <Reveal delay={160} className="relative mx-auto w-[13.5rem] sm:w-[15rem] lg:w-[16.5rem]">
          <div
            aria-hidden="true"
            className="absolute -inset-8 rounded-full bg-[radial-gradient(closest-side,rgba(255,122,26,0.18),transparent)] blur-2xl"
          />
          <div className="phone relative">
            <div className="phone-screen">
              <img
                src={asset('/images/screenshots/side.jpeg')}
                alt={t.a11y.screenshot(t.screens.slides[2].label)}
                width={738}
                height={1600}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
          <div className="absolute -right-3 -top-3 flex items-center gap-1.5 rounded-full border border-[#3ddc84]/30 bg-[#0b0d12] px-2.5 py-1.5 font-mono text-[0.62rem] text-[#3ddc84] shadow-lg sm:-right-5">
            <span className="animate-pulse-dot size-1.5 rounded-full bg-[#3ddc84]" aria-hidden="true" />
            {t.git.connected}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
