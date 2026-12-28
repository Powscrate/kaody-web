'use client';

import { useEffect, useState } from 'react';
import { useLocale } from './LocaleProvider';
import { Logo } from './Logo';
import { DigitalRain } from './DigitalRain';
import { HeroTerminal } from './HeroTerminal';
import { DownloadButton } from './Downloads';
import { DownloadCount } from './DownloadCount';
import { Tilt, useReducedMotion } from './effects';
import { asset } from '../lib/site';
import { siteConfig } from '../../site.config';

const TYPE_SPEED = 150;
const TYPE_HOLD = 850;

/** Types "Kaody" once, like the app splash, then leaves a blinking block cursor. */
function useTypewriter(word: string) {
  const reduced = useReducedMotion();
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduced) {
      setTyped(word);
      setDone(true);
      return;
    }
    setTyped('');
    setDone(false);
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      i += 1;
      setTyped(word.slice(0, i));
      if (i < word.length) {
        timer = setTimeout(step, TYPE_SPEED);
      } else {
        timer = setTimeout(() => setDone(true), TYPE_HOLD);
      }
    };
    timer = setTimeout(step, 300);
    return () => clearTimeout(timer);
  }, [word, reduced]);

  return { typed, done };
}

export function Hero() {
  const { t } = useLocale();
  const { typed, done } = useTypewriter(t.hero.typed);

  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-14 sm:pt-32 lg:pb-24">
      {/* Backdrop: digital rain + grid + glow */}
      <DigitalRain className="[mask-image:radial-gradient(120%_90%_at_60%_10%,#000_20%,transparent_78%)]" />
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="glow-orb animate-drift -top-24 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 bg-[#ff7a1a]/20 sm:h-[34rem] sm:w-[34rem]"
      />
      <div aria-hidden="true" className="glow-orb right-[-8%] top-1/3 h-64 w-64 bg-[#6fe8ff]/[0.07]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0b0d12]"
      />

      <div className="wrap relative grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
        {/* ── Copy ─────────────────────────────────────────────────────────── */}
        <div className="max-w-xl">
          <div className="mb-5 flex items-center gap-3">
            <Logo size={40} className="sm:hidden" detailed title="Kaody" />
            <Logo size={44} className="hidden sm:block" detailed title="Kaody" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3ddc84]/25 bg-[#3ddc84]/[0.07] px-2.5 py-1 font-mono text-[0.66rem] text-[#3ddc84]">
              <span className="size-1.5 rounded-full bg-[#3ddc84]" aria-hidden="true" />
              {t.hero.badge}
            </span>
          </div>

          {/* Wordmark typed like the app splash; full heading available to AT & crawlers */}
          <h1 className="font-mono text-[clamp(2.5rem,7vw,4.4rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-[#f3f5f9]">
            <span className="sr-only">
              Kaody — {t.hero.headLine1.replace(/\.$/, '')} {t.hero.headLine2} {t.hero.tagline}
            </span>
            <span aria-hidden="true" className="inline-flex items-baseline">
              <span>{typed}</span>
              <span
                className={`ml-1.5 inline-block h-[0.82em] w-[0.46em] translate-y-[0.02em] bg-[#ff7a1a] ${
                  done ? 'animate-[blink_1.15s_steps(2,jump-none)_infinite]' : ''
                }`}
              />
            </span>
          </h1>

          <p
            aria-hidden="true"
            className={`mt-3 font-mono text-[clamp(1.12rem,2.6vw,1.45rem)] font-medium tracking-tight text-[#dfe3ec] transition-opacity duration-700 ${
              done ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {t.hero.headLine1} <span className="text-heat">{t.hero.headLine2}</span>
          </p>

          <p aria-hidden="true" className="mt-2 font-mono text-sm text-[#8a93a6]">
            <span className="prompt">&gt;_</span> {t.hero.tagline}
          </p>

          <p className="lead mt-5 text-[1rem] sm:mt-6 sm:text-[1.02rem]">{t.hero.sub}</p>

          <div id="hero-cta" className="mt-6 flex flex-col gap-3 scroll-mt-24 sm:mt-8 sm:flex-row sm:items-center">
            <DownloadButton size="lg" className="w-full sm:w-auto" withMeta source="hero" />
          </div>
          <ul className="mt-4 flex flex-wrap sm:mt-6 items-center gap-x-2 gap-y-2 font-mono text-[0.72rem] text-[#8a93a6]">
            {t.hero.trust.map((item, i) => (
              <li key={item} className="flex items-center gap-2">
                {i > 0 && (
                  <span aria-hidden="true" className="text-[#3a4150]">
                    ·
                  </span>
                )}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Terminal + phone ────────────────────────────────────────────── */}
        <div className="relative mx-auto w-full max-w-[40rem] lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-10 rounded-[2.5rem] bg-[radial-gradient(55%_55%_at_45%_45%,rgba(255,122,26,0.17),transparent_72%)] blur-2xl"
          />

          <div className="relative flex items-end gap-3 sm:gap-4">
            <div className="relative min-w-0 flex-1">
              <HeroTerminal />
            </div>

            {/* Phone sits beside the terminal so the demo stays readable */}
            <Tilt max={9} className="animate-float-slow relative hidden w-[8.25rem] shrink-0 sm:block xl:w-[9.5rem]">
              <div className="phone">
                <div className="phone-screen">
                  <img
                    src={asset('/images/screenshots/editor.jpeg')}
                    alt={t.a11y.screenshot(t.screens.slides[0].label)}
                    width={738}
                    height={1600}
                    sizes="160px"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <span
                aria-hidden="true"
                className="absolute -left-3 top-10 hidden rotate-[-90deg] font-mono text-[0.55rem] tracking-[0.2em] text-[#4b5364] xl:block"
              >
                6.1&#8243;
              </span>
            </Tilt>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[0.66rem] text-[#8a93a6]">
            <span className="chip">v{siteConfig.version}</span>
            <span className="chip">
              <span className="size-1.5 rounded-full bg-[#3ddc84]" aria-hidden="true" />
              Android {siteConfig.minAndroid}+
            </span>
            <span className="chip">{siteConfig.fileSize}</span>
            <span className="chip hidden sm:inline-flex">{siteConfig.arch}</span>
          </div>

          <DownloadCount />
        </div>
      </div>
    </section>
  );
}
