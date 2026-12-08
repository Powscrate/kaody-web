'use client';

import { useLocale } from './LocaleProvider';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './effects';

const ICONS: Record<string, React.ReactNode> = {
  editor: (
    <>
      <path d="M8 8.5 5 11.5l3 3M14.5 8.5l3 3-3 3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m12 6-1.6 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="2.6" y="2.6" width="18.8" height="18.8" rx="4.2" stroke="currentColor" strokeWidth="1.4" opacity=".45" />
    </>
  ),
  terminal: (
    <>
      <rect x="2.6" y="3.6" width="18.8" height="16.8" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="m6.6 9 2.8 2.7-2.8 2.7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.8 14.6h5.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
  spark: (
    <>
      <path
        d="M12 2.8c.5 3.2 1.6 5.1 3.4 6.2 1.2.7 2.6 1 4.1 1.2-1.9.4-3.5 1-4.6 2.1-1.3 1.2-1.9 3-2.1 5.3-.4-2.6-1-4.5-2.4-5.7-1.1-1-2.6-1.5-4.7-1.7 2.2-.4 3.8-1 4.9-2.1 1.2-1.2 1.7-2.9 1.4-5.3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M18.6 15.4c.2 1.3.6 2.1 1.4 2.6.5.3 1.1.4 1.8.5-.9.2-1.6.5-2.1.9-.5.5-.8 1.2-.9 2.2-.2-1.1-.5-1.9-1-2.4-.5-.4-1.1-.6-2-.7 1-.2 1.6-.4 2.1-.8.4-.6.6-1.3.7-2.3Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </>
  ),
  git: (
    <>
      <circle cx="7" cy="6" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="7" cy="18" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 8.4v7.2M14.8 10.8 9 7.5M17 14.4c0 2.4-2 3.6-5 3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  split: (
    <>
      <rect x="2.6" y="4" width="18.8" height="16" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 4v16" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 9.2 8.3 11 6 12.8M15 15h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  palette: (
    <>
      <path
        d="M12 3.2c-5 0-8.8 3.7-8.8 8.5 0 4.9 3.6 8.3 8.2 8.3 1.6 0 2.4-.8 2.4-1.9 0-.9-.6-1.4-.6-2.2 0-1 .9-1.8 2.2-1.8h1.7c2 0 3.6-1.5 3.6-3.7 0-4-3.7-7.2-8.7-7.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="10" r="1.1" fill="currentColor" />
      <circle cx="11.4" cy="7.4" r="1.1" fill="currentColor" />
      <circle cx="15.5" cy="8.6" r="1.1" fill="currentColor" />
      <circle cx="7.6" cy="14" r="1.1" fill="currentColor" />
    </>
  ),
};

export function Features() {
  const { t } = useLocale();

  return (
    <section id="features" aria-labelledby="features-title" className="section-y relative">
      <div className="wrap">
        <SectionHeading id="features-title" eyebrow={t.features.eyebrow} title={t.features.title} sub={t.features.sub} />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:auto-rows-fr">
          {t.features.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 60} className="card card-hover group flex flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="icon-tile transition-transform duration-300 group-hover:-translate-y-0.5">
                  <svg viewBox="0 0 24 24" className="size-[1.35rem]" fill="none" aria-hidden="true">
                    {ICONS[item.icon]}
                  </svg>
                </span>
                <span className="font-mono text-[0.62rem] tabular-nums text-[#3d4453]">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-5 font-mono text-[1.02rem] font-semibold tracking-tight text-[#eef0f5]">{item.title}</h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-[#8a93a6]">{item.desc}</p>

              <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {item.points.map((p) => (
                  <li key={p} className="chip !py-1 !text-[0.64rem]">
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
