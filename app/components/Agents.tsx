'use client';

import { useLocale } from './LocaleProvider';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './effects';

function Check({ className = 'size-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="m4.5 12.5 5 5L19.5 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Static agent TUI — deliberately not animated so it reads as a screenshot. */
function AgentMock() {
  const { t } = useLocale();

  return (
    <div className="terminal overflow-hidden">
      <div className="terminal-bar">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="terminal-dot" />
          <span className="terminal-dot" />
          <span className="terminal-dot" />
        </div>
        <span className="ml-1.5 truncate font-mono text-[0.68rem] text-[#8a93a6]">{t.agents.mockTitle}</span>
        <span className="ml-auto flex items-center gap-1 rounded-full border border-[#6fe8ff]/20 bg-[#6fe8ff]/[0.06] px-2 py-0.5 font-mono text-[0.58rem] text-[#6fe8ff]">
          <span className="size-1.5 rounded-full bg-[#6fe8ff]" aria-hidden="true" />
          {t.agents.mockModel}
        </span>
      </div>

      <div className="terminal-body space-y-3 px-3.5 py-4 sm:px-5" aria-hidden="true">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 shrink-0 rounded border border-[#ff7a1a]/30 bg-[#ff7a1a]/10 px-1.5 py-px text-[0.6rem] text-[#ffb37a]">
            you
          </span>
          <p className="text-[#eef0f5]">{t.agents.mockPrompt}</p>
        </div>

        <div className="flex items-center gap-2 text-[#6b7487]">
          <span className="inline-block size-1.5 animate-pulse rounded-full bg-[#6fe8ff]" />
          <span>{t.agents.mockThinking}</span>
        </div>

        <div className="overflow-hidden rounded-md border border-white/[0.08] bg-black/30">
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-2.5 py-1.5 font-mono text-[0.6rem] text-[#6b7487]">
            <span className="flex gap-1">
              <span className="size-2 rounded-[2px] bg-[#ff7a1a]/70" />
              <span className="size-2 rounded-[2px] bg-[#3ddc84]/50" />
            </span>
            <span>DownloadButton.tsx</span>
            <span className="ml-auto tabular-nums">+2 −1</span>
          </div>
          <div className="px-2.5 py-2 font-mono text-[0.68rem] leading-relaxed">
            {t.agents.mockDiff.map((line) => (
              <div
                key={line.text}
                className={
                  line.op === 'add'
                    ? 'rounded-[3px] bg-[#3ddc84]/[0.08] text-[#8fe6b5]'
                    : line.op === 'del'
                      ? 'rounded-[3px] bg-[#ff5c5c]/[0.09] text-[#f19a9a] line-through decoration-[#ff5c5c]/50'
                      : 'text-[#7f889b]'
                }
              >
                <span className="mr-2 select-none opacity-50">{line.op === 'add' ? '+' : line.op === 'del' ? '−' : ' '}</span>
                {line.text}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-[#3ddc84]">
          <Check />
          <span>{t.agents.mockOk}</span>
        </div>

        <div className="flex items-center gap-2 rounded-md border border-white/[0.07] px-2.5 py-2 text-[#5b6475]">
          <span className="text-[#6fe8ff]">›</span>
          <span>{t.agents.mockHint}</span>
          <span className="cursor-block ml-auto !h-3 !w-[0.4em] !translate-y-0 !bg-[#6fe8ff]" />
        </div>
      </div>
    </div>
  );
}

export function Agents() {
  const { t } = useLocale();

  return (
    <section id="agents" aria-labelledby="agents-title" className="section-y relative">
      <div className="wrap">
        <SectionHeading id="agents-title" eyebrow={t.agents.eyebrow} title={t.agents.title} sub={t.agents.sub} />

        <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-[1fr_1fr_1.15fr]">
          {t.agents.cards.map((card, i) => {
            const soon = i === 1;
            return (
              <Reveal
                key={card.name}
                delay={i * 80}
                className={`card ${soon ? 'opacity-[0.72] grayscale-[0.35]' : 'card-hover'} flex flex-col p-5 sm:p-6`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`grid size-11 place-items-center rounded-xl border font-mono text-lg font-bold ${
                      soon
                        ? 'border-white/10 bg-white/[0.03] text-[#8a93a6]'
                        : 'border-[#ff7a1a]/25 bg-[#ff7a1a]/10 text-[#ff7a1a]'
                    }`}
                    aria-hidden="true"
                  >
                    {soon ? 'C' : 'O'}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.62rem] ${
                      soon ? 'border-white/10 text-[#8a93a6]' : 'border-[#3ddc84]/30 bg-[#3ddc84]/10 text-[#3ddc84]'
                    }`}
                  >
                    <span className={`size-1.5 rounded-full ${soon ? 'bg-[#8a93a6]' : 'bg-[#3ddc84] animate-pulse-dot'}`} aria-hidden="true" />
                    {soon ? t.agents.soon : t.agents.available}
                  </span>
                </div>

                <h3 className="mt-4 font-mono text-[1.15rem] font-semibold tracking-tight text-[#eef0f5]">{card.name}</h3>
                <p className="mt-0.5 font-mono text-[0.7rem] text-[#6f7789]">{card.tagline}</p>
                <p className="mt-3 text-[0.86rem] leading-relaxed text-[#8a93a6]">{card.desc}</p>

                <ul className="mt-4 space-y-1.5">
                  {card.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-[0.8rem] text-[#aab2c2]">
                      <Check className={`size-3.5 shrink-0 ${soon ? 'text-[#6b7487]' : 'text-[#3ddc84]'}`} />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  {soon ? (
                    <span className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-white/10 px-3 py-2.5 font-mono text-[0.72rem] text-[#6b7487]">
                      {card.cta}
                    </span>
                  ) : (
                    <span className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#ff7a1a]/25 bg-[#ff7a1a]/[0.08] px-3 py-2.5 font-mono text-[0.72rem] text-[#ffb37a]">
                      <span className="rounded bg-[#ff7a1a]/20 px-1.5 py-px text-[0.6rem] text-[#ffd0a8]">{t.agents.free}</span>
                      {card.cta}
                    </span>
                  )}
                </div>
              </Reveal>
            );
          })}

          <Reveal delay={160} className="lg:col-span-1">
            <AgentMock />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
