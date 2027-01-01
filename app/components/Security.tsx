'use client';

import { useLocale } from './LocaleProvider';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './effects';
import { CopyButton } from './Install';
import {
  apkFileName,
  getChecksumFileUrl,
  siteConfig,
} from '../../site.config';

function Check({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="m4.5 12.5 5 5L19.5 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Security() {
  const { t } = useLocale();
  const s = t.security;
  const sA11y = t.a11y;

  return (
    <section
      id="security"
      aria-labelledby="security-title"
      className="section-y relative overflow-hidden border-t border-white/[0.05] bg-[#080a0e]"
    >
      {/* Soft green / rust atmosphere behind the cards */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-8 size-[28rem] rounded-full bg-[#3ddc84]/[0.055] blur-[120px]" />
        <div className="absolute -right-24 bottom-0 size-[26rem] rounded-full bg-[#ff7a1a]/[0.07] blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6fe8ff]/[0.02] blur-[140px]" />
      </div>

      <div className="wrap relative">
        <SectionHeading
          id="security-title"
          eyebrow={s.eyebrow}
          title={s.title}
          sub={s.sub}
        />

        <div className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-12">
          {/* ── VirusTotal public scan ─────────────────────────────────────── */}
          <Reveal className="card card-hover flex flex-col p-5 sm:p-7 lg:col-span-7">
            <div className="flex items-start gap-4">
              <span
                className="icon-tile shrink-0 border-[#3ddc84]/25 bg-[#3ddc84]/[0.09] text-[#3ddc84]"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none">
                  <path
                    d="M12 3 5 5.8v5.4c0 4.2 2.8 7.7 7 9.3 4.2-1.6 7-5.1 7-9.3V5.8L12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path d="m8.8 11.7 2.3 2.3 4.2-4.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-[#3ddc84]">{s.scan.kicker}</p>
                <h3 className="mt-1 font-mono text-[1.02rem] font-semibold tracking-tight text-[#eef0f5] sm:text-[1.1rem]">
                  {s.scan.title}
                </h3>
              </div>
              <span className="chip ml-auto hidden !text-[0.6rem] sm:inline-flex">{apkFileName}</span>
            </div>

            <p className="mt-4 max-w-[58ch] text-[0.88rem] leading-relaxed text-[#9aa3b5]">{s.scan.body}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.virusTotalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#3ddc84]/30 bg-[#3ddc84]/[0.09] px-4 py-2.5 font-mono text-[0.78rem] font-medium text-[#86f2b9] transition-colors hover:border-[#3ddc84]/50 hover:bg-[#3ddc84]/[0.15]"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
                  <path d="M14 4h6v6M20 4l-9 9M18 13.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {s.scan.cta}
                <span className="sr-only">{sA11y.external}</span>
              </a>
              <span className="font-mono text-[0.66rem] text-[#6f7789]">virustotal.com</span>
            </div>
          </Reveal>

          {/* ── Signing certificate ────────────────────────────────────────── */}
          <Reveal delay={70} className="card card-hover flex flex-col p-5 sm:p-7 lg:col-span-5">
            <div className="flex items-start gap-4">
              <span className="icon-tile shrink-0" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="size-5" fill="none">
                  <circle cx="9" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.7" />
                  <path d="M13.2 12H21M17.5 12v3M20 12v2.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-[#ff9a52]">{s.signed.kicker}</p>
                <h3 className="mt-1 font-mono text-[1.02rem] font-semibold tracking-tight text-[#eef0f5] sm:text-[1.1rem]">
                  {s.signed.title}
                </h3>
              </div>
            </div>

            <p className="mt-4 text-[0.88rem] leading-relaxed text-[#9aa3b5]">{s.signed.body}</p>

            <div className="mt-auto pt-6">
              <div className="rounded-lg border border-white/[0.08] bg-black/40 p-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#6f7789]">
                    {s.signed.certLabel}
                  </span>
                  <CopyButton
                    value={siteConfig.signerCertSha256}
                    labels={{ copy: s.signed.copy, copied: s.signed.copied }}
                    label={sA11y.copyCert}
                  />
                </div>
                <code className="block break-all font-mono text-[0.66rem] leading-relaxed text-[#b7bfcf]">
                  {siteConfig.signerCertSha256}
                </code>
              </div>
              <p className="mt-2.5 font-mono text-[0.66rem] text-[#6f7789]">
                {s.signed.signerLabel}: <span className="text-[#9aa3b5]">{s.signed.signer}</span>
              </p>
            </div>
          </Reveal>

          {/* ── No tracking ────────────────────────────────────────────────── */}
          <Reveal delay={40} className="card card-hover flex flex-col p-5 sm:p-7 lg:col-span-5">
            <div className="flex items-start gap-4">
              <span
                className="icon-tile shrink-0 border-[#3ddc84]/20 bg-[#3ddc84]/[0.07] text-[#3ddc84]"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none">
                  <path d="M3.5 12s3-5.7 8.5-5.7 8.5 5.7 8.5 5.7-3 5.7-8.5 5.7S3.5 12 3.5 12Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.6" />
                  <path d="m4.5 4.5 15 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-[#3ddc84]">{s.privacy.kicker}</p>
                <h3 className="mt-1 font-mono text-[1.02rem] font-semibold tracking-tight text-[#eef0f5] sm:text-[1.1rem]">
                  {s.privacy.title}
                </h3>
              </div>
            </div>

            <ul className="mt-5 space-y-3">
              {s.privacy.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[0.87rem] leading-relaxed text-[#c8cede]">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#3ddc84]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p className="mt-auto pt-5 font-mono text-[0.66rem] leading-relaxed text-[#6f7789]">{s.privacy.libs}</p>
          </Reveal>

          {/* ── Permissions ────────────────────────────────────────────────── */}
          <Reveal delay={110} className="card card-hover flex flex-col p-5 sm:p-7 lg:col-span-7">
            <div className="flex items-start gap-4">
              <span className="icon-tile shrink-0" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="size-5" fill="none">
                  <path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <circle cx="8" cy="7" r="1.7" fill="currentColor" />
                  <circle cx="15" cy="12" r="1.7" fill="currentColor" />
                  <circle cx="10" cy="17" r="1.7" fill="currentColor" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-[#ff9a52]">{s.permissions.kicker}</p>
                <h3 className="mt-1 font-mono text-[1.02rem] font-semibold tracking-tight text-[#eef0f5] sm:text-[1.1rem]">
                  {s.permissions.title}
                </h3>
              </div>
            </div>

            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {s.permissions.rows.map((row) => (
                <div key={row.perm} className="rounded-lg border border-white/[0.06] bg-white/[0.018] p-3.5">
                  <p className="font-mono text-[0.74rem] font-medium text-[#dfe3eb]">{row.perm}</p>
                  <p className="mt-1 text-[0.78rem] leading-relaxed text-[#7d8699]">{row.why}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 border-t border-white/[0.06] pt-4">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#6f7789]">
                {s.permissions.neverTitle}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {s.permissions.never.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 font-mono text-[0.64rem] text-[#7d8699]"
                  >
                    <svg viewBox="0 0 24 24" className="size-2.5 text-[#ff7a1a]/70" fill="none" aria-hidden="true">
                      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ── Verify it yourself ─────────────────────────────────────────── */}
          <Reveal delay={150} className="card p-5 sm:p-7 lg:col-span-12">
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-10">
              <div>
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-[#ff9a52]">{s.verify.kicker}</p>
                <h3 className="mt-1 font-mono text-[1.05rem] font-semibold tracking-tight text-[#eef0f5] sm:text-[1.15rem]">
                  {s.verify.title}
                </h3>
                <p className="mt-3 max-w-[48ch] text-[0.88rem] leading-relaxed text-[#8a93a6]">{s.verify.desc}</p>
                <a
                  href={getChecksumFileUrl()}
                  download
                  className="mt-4 inline-flex items-start gap-2 font-mono text-[0.74rem] text-[#9aa3b5] underline decoration-white/15 underline-offset-4 transition-colors hover:text-[#e6e8ee]"
                >
                  <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0" fill="none" aria-hidden="true">
                    <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>
                    {s.verify.download}
                    <span className="mt-0.5 block break-all text-[0.64rem] text-[#6f7789]">{apkFileName}.sha256</span>
                  </span>
                </a>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-black/50 p-4 sm:p-5">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-[#ff5f56]/70" />
                  <span className="size-2.5 rounded-full bg-[#ffbd2e]/70" />
                  <span className="size-2.5 rounded-full bg-[#27c93f]/70" />
                </div>
                <div className="mt-4 space-y-4 font-mono text-[0.7rem] leading-relaxed">
                  <div>
                    <p className="break-all text-[#d6dbe6]">
                      <span className="prompt">$</span> sha256sum {apkFileName}
                    </p>
                    <p className="mt-1.5 text-[0.58rem] uppercase tracking-[0.14em] text-[#6f7789]">{s.verify.expectedSha}</p>
                    <code className="mt-1 block break-all text-[#3ddc84]">{siteConfig.sha256}</code>
                  </div>
                  <div className="border-t border-white/[0.06] pt-4">
                    <p className="break-all text-[#d6dbe6]">
                      <span className="prompt">$</span> apksigner verify --print-certs {apkFileName}
                    </p>
                    <p className="mt-1.5 text-[0.58rem] uppercase tracking-[0.14em] text-[#6f7789]">{s.verify.expectedCert}</p>
                    <code className="mt-1 block break-all text-[#3ddc84]">{siteConfig.signerCertSha256}</code>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ── Play Protect note ──────────────────────────────────────────── */}
          <Reveal
            delay={190}
            className="flex items-start gap-3.5 rounded-xl border border-[#ff7a1a]/20 bg-[#ff7a1a]/[0.05] px-4 py-4 sm:px-6 lg:col-span-12"
          >
            <span
              className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-[#ff7a1a]/25 bg-[#ff7a1a]/10 text-[#ff9a52]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none">
                <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
                <path d="M12 11v5M12 7.8v.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
            <div>
              <p className="font-mono text-[0.82rem] font-semibold text-[#ffb37a]">{s.warning.title}</p>
              <p className="mt-1 max-w-[95ch] text-[0.84rem] leading-relaxed text-[#9aa3b5]">{s.warning.body}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
