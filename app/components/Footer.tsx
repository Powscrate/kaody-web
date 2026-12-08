'use client';

import { useState } from 'react';
import { useLocale } from './LocaleProvider';
import { Logo } from './Logo';
import { GitHubIcon } from './CodeIcons';
import { Reveal } from './effects';
import { siteConfig } from '../../site.config';

type Panel = 'licenses' | 'privacy' | null;

export function Footer() {
  const { t, locale, setLocale } = useLocale();
  const [panel, setPanel] = useState<Panel>(null);

  const Legal = ({ title, body }: { title: string; body: string }) => (
    <div className="rounded-xl border border-white/[0.07] bg-white/[0.015] p-4 text-[0.78rem] leading-relaxed text-[#8a93a6] sm:p-5">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h3 className="font-mono text-[0.78rem] uppercase tracking-[0.12em] text-[#c8cede]">{title}</h3>
        <button
          type="button"
          onClick={() => setPanel(null)}
          className="font-mono text-[0.65rem] text-[#6f7789] hover:text-[#e6e8ee]"
        >
          {t.a11y.close} ×
        </button>
      </div>
      {body}
    </div>
  );

  return (
    <footer className="relative border-t border-white/[0.07] bg-[#07090d]">
      <div className="wrap py-12 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <Logo size={30} />
              <span className="font-mono text-[1rem] font-bold tracking-tight">Kaody</span>
              <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[0.6rem] text-[#8a93a6]">
                v{siteConfig.version}
              </span>
            </a>
            <p className="mt-3 max-w-[26ch] font-mono text-[0.78rem] text-[#6f7789]">{t.footer.tagline}</p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={siteConfig.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`GitHub${t.a11y.external}`}
                className="grid size-9 place-items-center rounded-lg border border-white/10 text-[#8a93a6] transition-colors hover:border-white/25 hover:text-[#e6e8ee]"
              >
                <GitHubIcon className="size-4" />
              </a>
              <a
                href={siteConfig.licenseUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="chip hover:border-white/20 hover:text-[#c8cede]"
              >
                GPL-3.0
              </a>
              <span className="chip">
                <span className="size-1.5 rounded-full bg-[#3ddc84]" aria-hidden="true" />
                Android {siteConfig.minAndroid}+
              </span>
            </div>
          </div>

          <nav aria-label={t.footer.product}>
            <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[#6f7789]">{t.footer.product}</h2>
            <ul className="mt-3 space-y-2 text-[0.84rem]">
              {(['features', 'screens', 'install', 'faq'] as const).map((key) => (
                <li key={key}>
                  <a href={`#${key}`} className="text-[#8a93a6] transition-colors hover:text-[#e6e8ee]">
                    {t.footer.links[key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footer.resources}>
            <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[#6f7789]">{t.footer.resources}</h2>
            <ul className="mt-3 space-y-2 text-[0.84rem]">
              <li>
                <a href={siteConfig.repoUrl} target="_blank" rel="noreferrer noopener" className="text-[#8a93a6] transition-colors hover:text-[#e6e8ee]">
                  {t.footer.links.repo}
                </a>
              </li>
              <li>
                <a href={`${siteConfig.repoUrl}/releases`} target="_blank" rel="noreferrer noopener" className="text-[#8a93a6] transition-colors hover:text-[#e6e8ee]">
                  {t.footer.links.releases}
                </a>
              </li>
              <li>
                <button type="button" onClick={() => setPanel(panel === 'licenses' ? null : 'licenses')} aria-expanded={panel === 'licenses'} className="text-left text-[#8a93a6] transition-colors hover:text-[#e6e8ee]">
                  {t.footer.links.licenses}
                </button>
              </li>
            </ul>
          </nav>

          <nav aria-label={t.footer.legal}>
            <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[#6f7789]">{t.footer.legal}</h2>
            <ul className="mt-3 space-y-2 text-[0.84rem]">
              <li>
                <a href={siteConfig.licenseUrl} target="_blank" rel="noreferrer noopener" className="text-[#8a93a6] transition-colors hover:text-[#e6e8ee]">
                  {t.footer.links.license}
                </a>
              </li>
              <li>
                <button type="button" onClick={() => setPanel(panel === 'privacy' ? null : 'privacy')} aria-expanded={panel === 'privacy'} className="text-left text-[#8a93a6] transition-colors hover:text-[#e6e8ee]">
                  {t.footer.links.privacy}
                </button>
              </li>
            </ul>
          </nav>
        </div>

        {/* Expandable disclosures keep the page one-page. */}
        <div className="mt-8 space-y-3">
          {panel === 'licenses' && <Legal title={t.footer.licensesTitle} body={t.footer.licensesBody} />}
          {panel === 'privacy' && <Legal title={t.footer.privacyTitle} body={t.footer.privacyBody} />}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.7rem] text-[#5b6475]">{t.footer.copyright(2026)}</p>

          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-[0.68rem] text-[#4b5364] md:inline">{t.footer.builtWith}</span>
            <div role="group" aria-label={t.a11y.language} className="flex items-center rounded-full border border-white/10 p-0.5 font-mono text-[0.66rem]">
              {(['en', 'fr'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-pressed={locale === code}
                  className={`rounded-full px-2.5 py-1 transition-colors ${
                    locale === code ? 'bg-white/10 font-semibold text-[#e6e8ee]' : 'text-[#6f7789] hover:text-[#c8cede]'
                  }`}
                >
                  {code.toUpperCase()}
                  <span className="sr-only"> — {code === 'en' ? 'English' : 'Français'}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative bottom rule */}
      <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-[#ff7a1a]/40 to-transparent" />
    </footer>
  );
}
