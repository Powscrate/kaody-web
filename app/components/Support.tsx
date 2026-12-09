'use client';

import { useState } from 'react';
import { useLocale } from './LocaleProvider';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './effects';
import { CopyButton } from './Install';
import { siteConfig } from '../../site.config';

type Method = 'mvola' | 'bank';

function MethodHeader({
  method,
  title,
  hint,
  icon,
  open,
  onToggle,
  show,
  hide,
}: {
  method: Method;
  title: string;
  hint: string;
  icon: React.ReactNode;
  open: boolean;
  onToggle: (method: Method) => void;
  show: string;
  hide: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onToggle(method)}
      aria-expanded={open}
      aria-controls={`${method}-panel`}
      className="group flex w-full items-center gap-3.5 p-4 text-left sm:p-5"
    >
      <Tile>{icon}</Tile>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[0.95rem] font-semibold tracking-tight text-[#eef0f5]">
          {title}
        </span>
        <span className="mt-0.5 block truncate text-[0.76rem] text-[#8a93a6]">{hint}</span>
      </span>
      <span className="flex shrink-0 items-center gap-2 font-mono text-[0.66rem] text-[#6f7789] transition-colors group-hover:text-[#c8cede]">
        <span>{open ? hide : show}</span>
        <svg
          viewBox="0 0 24 24"
          className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          fill="none"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}

function Tile({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#ff7a1a]/25 bg-[#ff7a1a]/10 text-[#ff9a52]"
    >
      {children}
    </span>
  );
}

type FieldProps = {
  label: string;
  value: string;
  mono?: boolean;
  copy?: { value: string; copy: string; copied: string };
};

function Field({ label, value, mono = false, copy }: FieldProps) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-white/[0.06] py-2.5 first:pt-0 last:border-0 last:pb-0">
      <div className="min-w-0">
        <dt className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[#6f7789]">{label}</dt>
        <dd className={`mt-0.5 break-all text-[0.86rem] leading-relaxed text-[#d3d9e4] ${mono ? 'font-mono' : ''}`}>{value}</dd>
      </div>
      {copy && (
        <CopyButton
          value={copy.value}
          labels={{ copy: copy.copy, copied: copy.copied }}
          label={`${copy.copy} — ${label}`}
        />
      )}
    </div>
  );
}

/** Optional support options, collapsed by default so they never dominate the page. */
export function Support() {
  const { t } = useLocale();
  const { support } = t;
  const { mvola, bank } = siteConfig.support;
  const [open, setOpen] = useState<Record<Method, boolean>>({ mvola: false, bank: false });

  const toggle = (method: Method) =>
    setOpen((current) => ({ ...current, [method]: !current[method] }));

  return (
    <section id="support" aria-labelledby="support-title" className="section-y relative">
      <div className="wrap">
        <SectionHeading
          id="support-title"
          eyebrow={support.eyebrow}
          title={support.title}
          sub={support.sub}
        />

        <div className="mt-7 grid items-start gap-3 lg:grid-cols-2">
          <Reveal className="card overflow-hidden">
            <MethodHeader
              method="mvola"
              title={support.mvola.title}
              hint={support.mvola.hint}
              open={open.mvola}
              onToggle={toggle}
              show={support.show}
              hide={support.hide}
              icon={
                <svg viewBox="0 0 24 24" className="size-[18px]" fill="none">
                  <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.4" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M10.3 18.4h3.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M9.2 8.4h5.6M9.2 11.6h5.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              }
            />
            {open.mvola && (
              <div id="mvola-panel" className="border-t border-white/[0.07] px-4 pb-4 pt-3.5 sm:px-5">
                <p className="mb-3 text-[0.78rem] leading-relaxed text-[#8a93a6]">{support.mvola.note}</p>
                <dl>
                  <Field
                    label={support.mvola.numberLabel}
                    value={mvola.number}
                    mono
                    copy={{ value: mvola.number, copy: support.mvola.copy, copied: support.mvola.copied }}
                  />
                  <Field label={support.mvola.holderLabel} value={mvola.holder} />
                </dl>
              </div>
            )}
          </Reveal>

          <Reveal delay={80} className="card overflow-hidden">
            <MethodHeader
              method="bank"
              title={support.bank.title}
              hint={support.bank.hint}
              open={open.bank}
              onToggle={toggle}
              show={support.show}
              hide={support.hide}
              icon={
                <svg viewBox="0 0 24 24" className="size-[18px]" fill="none">
                  <path d="M3.5 9.2 12 3.8l8.5 5.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5.2 9.8v9.4M18.8 9.8v9.4M9 12.4v6.8M15 12.4v6.8M3 20.2h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              }
            />
            {open.bank && (
              <div id="bank-panel" className="border-t border-white/[0.07] px-4 pb-4 pt-3.5 sm:px-5">
                <p className="mb-3 text-[0.78rem] leading-relaxed text-[#8a93a6]">{support.bank.note}</p>
                <dl>
                  <Field label={support.bank.holderLabel} value={bank.holder} />
                  <Field label={support.bank.bankLabel} value={bank.bank} />
                  <Field label={support.bank.branchLabel} value={bank.branch} />
                  <Field
                    label={support.bank.ibanLabel}
                    value={bank.iban}
                    mono
                    copy={{ value: bank.iban, copy: support.bank.copy, copied: support.bank.copied }}
                  />
                  <Field label={support.bank.accountLabel} value={bank.account} mono />
                  <Field label={support.bank.bicLabel} value={bank.bic} mono />
                  <Field label={support.bank.currencyLabel} value={bank.currency} />
                </dl>
              </div>
            )}
          </Reveal>
        </div>

        <Reveal delay={120} className="mt-5">
          <p className="font-mono text-[0.76rem] text-[#6f7789]">
            {support.question}{' '}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="text-[#8a93a6] underline decoration-white/15 underline-offset-4 transition-colors hover:text-[#e6e8ee]"
            >
              {siteConfig.contactEmail}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
