'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale } from './LocaleProvider';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './effects';
import { asset } from '../lib/site';

export function Screens() {
  const { t } = useLocale();
  const slides = t.screens.slides;
  const railRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const scrollTo = useCallback((i: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const child = rail.children[i] as HTMLElement | undefined;
    if (!child) return;
    const center = child.offsetLeft - rail.offsetLeft - (rail.clientWidth - child.clientWidth) / 2;
    // Never overscroll to the left: the first slide should sit flush with the gutter.
    rail.scrollTo({
      left: Math.max(0, center),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }, []);

  // Keep the counter in sync with manual swipes.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const center = rail.scrollLeft + rail.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        Array.from(rail.children).forEach((child, i) => {
          const el = child as HTMLElement;
          const c = el.offsetLeft - rail.offsetLeft + el.clientWidth / 2;
          const d = Math.abs(c - center);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        });
        setIndex(best);
      });
    };
    rail.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      rail.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="screens"
      aria-labelledby="screens-title"
      className="relative overflow-hidden border-y border-white/[0.05] bg-[#090b10] py-[clamp(4.5rem,9vw,8.5rem)]"
    >
      <div aria-hidden="true" className="glow-orb left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 bg-[#ff7a1a]/[0.06]" />

      <div className="wrap relative">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="screens-title" eyebrow={t.screens.eyebrow} title={t.screens.title} sub={t.screens.sub} />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTo(Math.max(0, index - 1))}
              aria-label={t.a11y.prev}
              className="grid size-10 place-items-center rounded-lg border border-white/10 text-[#c8cede] transition-colors hover:border-white/25 hover:bg-white/[0.04] disabled:opacity-40"
              disabled={index === 0}
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
                <path d="M14.5 6 8.5 12l6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="w-12 text-center font-mono text-[0.7rem] tabular-nums text-[#6f7789]">
              {String(index + 1).padStart(2, '0')}/{String(slides.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => scrollTo(Math.min(slides.length - 1, index + 1))}
              aria-label={t.a11y.next}
              className="grid size-10 place-items-center rounded-lg border border-white/10 text-[#c8cede] transition-colors hover:border-white/25 hover:bg-white/[0.04] disabled:opacity-40"
              disabled={index === slides.length - 1}
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
                <path d="m9.5 6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={railRef}
        className="rail relative mt-6 [&>:first-child]:scroll-ms-5"
        role="region"
        aria-label={t.a11y.carousel}
        tabIndex={0}
      >
        {slides.map((slide, i) => (
          <figure key={slide.file} className="w-[10.5rem] sm:w-[12rem] lg:w-[13.5rem]">
            <div className={`phone transition-all duration-500 ${index === i ? '' : 'opacity-80'}`}>
              <div className="phone-screen">
                <img
                  src={asset(`/images/screenshots/${slide.file}.jpeg`)}
                  alt={t.a11y.screenshot(slide.label)}
                  width={738}
                  height={1600}
                  loading={i < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <figcaption
              className={`mt-4 text-center font-mono text-[0.7rem] transition-colors ${
                index === i ? 'text-[#e6e8ee]' : 'text-[#6f7789]'
              }`}
            >
              <span className="text-[#ff7a1a]">{String(i + 1).padStart(2, '0')}</span> {slide.label}
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="wrap relative mt-1 flex items-center justify-center gap-2 font-mono text-[0.65rem] text-[#4b5364]">
        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" aria-hidden="true">
          <path d="M4 12h16M14 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {t.screens.swipe}
      </p>
    </section>
  );
}
