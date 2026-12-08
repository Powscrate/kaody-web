'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from './LocaleProvider';

type Line = { kind: 'cmd' | 'out' | 'ok' | 'agent' | 'agentDim'; text: string };

/** Tuned so the whole sequence lands in ~5.5 s, fast enough to hold attention. */
const SPEED: Record<Line['kind'], number> = {
  cmd: 24,
  out: 4,
  ok: 6,
  agent: 13,
  agentDim: 5,
};

const HOLD_AFTER: Record<Line['kind'], number> = {
  cmd: 220,
  out: 55,
  ok: 150,
  agent: 340,
  agentDim: 90,
};

export function HeroTerminal() {
  const { t } = useLocale();
  const lines = t.terminal.lines as readonly Line[];
  const wrapRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState(0);
  const [chars, setChars] = useState(0);
  const [started, setStarted] = useState(false);
  const [instant, setInstant] = useState(false);
  const [inView, setInView] = useState(true);

  // Reduced motion → show the finished terminal immediately.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setInstant(mq.matches);
      if (mq.matches) {
        setStep(lines.length);
        setChars(0);
      }
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [lines.length]);

  // Kick off shortly after mount, and pause while the hero is off screen.
  useEffect(() => {
    const node = wrapRef.current;
    const timer = setTimeout(() => setStarted(true), 120);
    if (!node || !('IntersectionObserver' in window)) return () => clearTimeout(timer);
    const io = new IntersectionObserver((entries) => setInView(entries.some((e) => e.isIntersecting)), {
      threshold: 0.05,
    });
    io.observe(node);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!started || instant || !inView) return;

    const line = lines[step];

    if (!line) {
      // Whole sequence finished — hold, then loop.
      const hold = setTimeout(() => {
        setStep(0);
        setChars(0);
      }, 5200);
      return () => clearTimeout(hold);
    }

    if (chars < line.text.length) {
      const tick = setTimeout(() => setChars((c) => c + 1), SPEED[line.kind]);
      return () => clearTimeout(tick);
    }

    const advance = setTimeout(() => {
      setStep((s) => s + 1);
      setChars(0);
    }, HOLD_AFTER[line.kind]);
    return () => clearTimeout(advance);
  }, [started, instant, inView, step, chars, lines]);

  const renderLine = (line: Line, index: number) => {
    const isActive = index === step;
    const text = index < step ? line.text : isActive ? line.text.slice(0, chars) : '';
    if (index > step) return null;

    if (line.kind === 'cmd') {
      return (
        <div key={index} className="flex gap-2 sm:gap-3">
          <span className="prompt shrink-0">~ ❯</span>
          <span className="min-w-0 break-words text-[#f0f2f7]">
            {text}
            {isActive && <span className="cursor-block ml-0.5" />}
          </span>
        </div>
      );
    }

    if (line.kind === 'out') {
      return (
        <div key={index} className="pl-5 text-[#7f889b] sm:pl-6">
          {text}
        </div>
      );
    }

    if (line.kind === 'ok') {
      return (
        <div key={index} className="flex gap-2 pl-5 text-[#3ddc84] sm:pl-6">
          <span aria-hidden="true">✓</span>
          <span>{text}</span>
        </div>
      );
    }

    if (line.kind === 'agent') {
      return (
        <div
          key={index}
          className="mt-2 flex items-start gap-2 rounded-md border border-[#6fe8ff]/15 bg-[#6fe8ff]/[0.04] px-2.5 py-1.5 text-[#cfe9f5] sm:ml-3"
        >
          <span className="mt-0.5 inline-block size-1.5 shrink-0 animate-pulse rounded-full bg-[#6fe8ff]" aria-hidden="true" />
          <span className="min-w-0 break-words">
            {text}
            {isActive && <span className="cursor-block ml-0.5 bg-[#6fe8ff]" />}
          </span>
        </div>
      );
    }

    return (
      <div key={index} className="ml-3 pl-3 text-[#8a93a6] sm:ml-6">
        {text}
      </div>
    );
  };

  const agentStarted = step >= 7;

  return (
    <div ref={wrapRef} className="terminal relative w-full" role="img" aria-label={t.hero.terminalAria}>
      {/* window chrome */}
      <div className="terminal-bar">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="terminal-dot" />
          <span className="terminal-dot" />
          <span className="terminal-dot" />
        </div>
        <span className="ml-2 truncate font-mono text-[0.68rem] tracking-tight text-[#8a93a6]">
          {t.terminal.title}
        </span>
        <span className="ml-auto flex items-center gap-1.5 rounded-full border border-[#3ddc84]/20 bg-[#3ddc84]/[0.07] px-2 py-0.5 font-mono text-[0.6rem] text-[#3ddc84]">
          <span className="size-1.5 rounded-full bg-[#3ddc84]" aria-hidden="true" />
          {t.terminal.status}
        </span>
      </div>

      {/* body */}
      <div className="terminal-body px-3.5 pb-3 pt-3 sm:px-5 sm:pb-4 sm:pt-4" aria-hidden="true">
        <div className="min-h-[11.5rem] sm:min-h-[15rem]">{lines.map(renderLine)}</div>

        {/* agent composer */}
        <div
          className={`mt-2 border-t border-dashed border-white/10 pt-2 transition-opacity duration-500 ${
            agentStarted ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="text-[#6fe8ff]">›</span>
            <span className="text-[#5b6475]">{t.terminal.input}</span>
            <span className="ml-auto hidden items-center gap-1 rounded border border-white/10 px-1.5 py-px text-[0.6rem] text-[#6b7487] sm:inline-flex">
              ⏎
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
