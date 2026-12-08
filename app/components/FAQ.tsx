'use client';

import { useState } from 'react';
import { useLocale } from './LocaleProvider';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './effects';

export function FAQ() {
  const { t } = useLocale();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y relative border-t border-white/[0.05] bg-[#090b10]">
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="faq-title" eyebrow={t.faq.eyebrow} title={t.faq.title} />
          <Reveal as="p" delay={120} className="mt-4 font-mono text-[0.75rem] leading-relaxed text-[#6f7789]">
            <span className="prompt">$</span> kaody --about
            <br />
            <span className="text-[#3ddc84]">✓</span> {t.cta.meta}
          </Reveal>
        </div>

        <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {t.faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 40}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    className="group flex w-full items-center gap-3 py-4 text-left"
                  >
                    <span className="font-mono text-[0.72rem] text-[#ff7a1a]" aria-hidden="true">
                      <span className="mr-2 hidden text-[#4b5364] sm:inline">{String(i + 1).padStart(2, '0')}</span>
                      //
                    </span>
                    <span
                      className={`flex-1 font-mono text-[0.92rem] font-medium tracking-tight transition-colors sm:text-[0.98rem] ${
                        isOpen ? 'text-[#ffb37a]' : 'text-[#e6e8ee] group-hover:text-white'
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative grid size-7 shrink-0 place-items-center rounded-md border transition-colors ${
                        isOpen ? 'border-[#ff7a1a]/40 bg-[#ff7a1a]/10 text-[#ff9a52]' : 'border-white/10 text-[#8a93a6] group-hover:border-white/25'
                      }`}
                    >
                      <span className="absolute h-[1.5px] w-3 rounded bg-current" />
                      <span
                        className={`absolute h-3 w-[1.5px] rounded bg-current transition-transform duration-300 ${
                          isOpen ? 'scale-y-0' : 'scale-y-100'
                        }`}
                      />
                    </span>
                  </button>
                </h3>
                <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-button-${i}`} className="faq-panel" data-open={isOpen}>
                  <div>
                    <p className="pb-5 pl-[2rem] pr-10 text-[0.86rem] leading-relaxed text-[#9aa3b5]">{item.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
