'use client';

import { useLocale } from './LocaleProvider';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './effects';
import { CopyButton } from './Install';
import { siteConfig } from '../../site.config';

function Tile({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#ff7a1a]/25 bg-[#ff7a1a]/10 text-[#ff9a52]"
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
    <div className="flex items-start justify-between gap-3 border-b border-white/[0.06] py-3 first:pt-0 last:border-0 last:pb-0">
      <div className="min-w-0">
        <dt className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#6f7789]">{label}</dt>
        <dd className={`mt-1 break-all text-[0.9rem] leading-relaxed text-[#d3d9e4] ${mono ? 'font-mono' : ''}`}>{value}</dd>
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

/** Optional support options. Nothing here is required to use Kaody. */
export function Support() {
  const { t } = useLocale();
  const { support } = t;
  const { mvola, bank } = siteConfig.support;

  return (
    <section id="support" aria-labelledby="support-title" className="section-y relative">
      <div className="wrap">
        <SectionHeading
          id="support-title"
          eyebrow={support.eyebrow}
          title={support.title}
          sub={support.sub}
        />

        <div className="mt-9 grid gap-4 lg:grid-cols-2">
          <Reveal className="card card-hover p-5 sm:p-6">
            <div className="flex items-start gap-3.5">
              <Tile>
                <svg viewBox="0 0 24 24" className="size-5" fill="none">
                  <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.4" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M10.3 18.4h3.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M9.2 8.4h5.6M9.2 11.6h5.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </Tile>
              <div>
                <h3 className="font-mono text-[1rem] font-semibold tracking-tight text-[#eef0f5]">
                  {support.mvola.title}
                </h3>
                <p className="mt-1 text-[0.82rem] leading-relaxed text-[#8a93a6]">{support.mvola.note}</p>
              </div>
            </div>

            <dl className="mt-5">
              <Field
                label={support.mvola.numberLabel}
                value={mvola.number}
                mono
                copy={{ value: mvola.number, copy: support.mvola.copy, copied: support.mvola.copied }}
              />
              <Field label={support.mvola.holderLabel} value={mvola.holder} />
            </dl>
          </Reveal>

          <Reveal delay={80} className="card card-hover p-5 sm:p-6">
            <div className="flex items-start gap-3.5">
              <Tile>
                <svg viewBox="0 0 24 24" className="size-5" fill="none">
                  <path d="M3.5 9.2 12 3.8l8.5 5.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5.2 9.8v9.4M18.8 9.8v9.4M9 12.4v6.8M15 12.4v6.8M3 20.2h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </Tile>
              <div>
                <h3 className="font-mono text-[1rem] font-semibold tracking-tight text-[#eef0f5]">
                  {support.bank.title}
                </h3>
                <p className="mt-1 text-[0.82rem] leading-relaxed text-[#8a93a6]">{support.bank.note}</p>
              </div>
            </div>

            <dl className="mt-5">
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
          </Reveal>
        </div>

        <Reveal delay={140} className="mt-6">
          <p className="font-mono text-[0.78rem] text-[#6f7789]">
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
