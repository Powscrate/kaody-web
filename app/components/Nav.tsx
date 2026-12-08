'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from './LocaleProvider';
import { Logo } from './Logo';
import { GitHubIcon } from './CodeIcons';
import { getDownloadUrl, siteConfig } from '../../site.config';

const SECTIONS = ['features', 'git', 'agents', 'screens', 'install', 'faq'] as const;

export function Nav() {
  const { t, locale, setLocale } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Escape closes the mobile sheet; lock scroll while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const LangToggle = ({ className = '' }: { className?: string }) => (
    <div
      role="group"
      aria-label={t.a11y.language}
      className={`relative flex items-center rounded-full border border-white/10 bg-white/[0.03] p-0.5 font-mono text-[0.7rem] ${className}`}
    >
      {(['en', 'fr'] as const).map((code) => {
        const selected = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={selected}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              selected ? 'bg-[#ff7a1a] font-semibold text-[#190b02]' : 'text-[#8a93a6] hover:text-[#e6e8ee]'
            }`}
          >
            {code.toUpperCase()}
            <span className="sr-only"> — {code === 'en' ? 'English' : 'Français'}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || open
            ? 'border-b border-white/[0.07] bg-[#0b0d12]/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="wrap flex h-16 items-center gap-3 sm:h-[4.25rem]">
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-2.5 rounded-lg py-1"
            aria-label={`Kaody — ${t.hero.tagline}`}
          >
            <Logo size={30} className="transition-transform duration-300 group-hover:-rotate-6" />
            <span className="font-mono text-[1.02rem] font-bold tracking-tight">Kaody</span>
            <span className="hidden rounded border border-white/10 px-1.5 py-0.5 font-mono text-[0.6rem] text-[#8a93a6] sm:inline">
              v{siteConfig.version}
            </span>
          </a>

          <nav aria-label={t.a11y.mainNav} className="ml-4 hidden items-center gap-0.5 lg:flex">
            {SECTIONS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`relative rounded-md px-3 py-2 text-[0.86rem] transition-colors ${
                  active === id ? 'text-[#e6e8ee]' : 'text-[#8a93a6] hover:text-[#e6e8ee]'
                }`}
              >
                {t.nav[id]}
                {active === id && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-[#ff7a1a] to-transparent"
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <LangToggle className="hidden xs:flex sm:flex" />

            <a
              href={siteConfig.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="hidden size-9 items-center justify-center rounded-lg border border-white/10 text-[#8a93a6] transition-colors hover:border-white/25 hover:text-[#e6e8ee] sm:flex"
              aria-label={`GitHub${t.a11y.external}`}
            >
              <GitHubIcon className="size-[1.05rem]" />
            </a>

            <a
              href={getDownloadUrl()}
              download
              className="btn btn-primary hidden !rounded-lg px-4 py-2.5 text-[0.84rem] sm:inline-flex"
            >
              <span>{t.nav.download}</span>
              <span className="font-mono text-[0.7rem] opacity-70">v{siteConfig.version}</span>
            </a>

            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.a11y.close : t.a11y.menu}
              className="flex size-10 items-center justify-center rounded-lg border border-white/10 text-[#e6e8ee] lg:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-300 ${
                    open ? 'top-1.5 rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-[1.5px] w-full rounded bg-current transition-opacity duration-200 ${
                    open ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-300 ${
                    open ? 'top-1.5 -rotate-45' : 'top-3'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        aria-label={t.a11y.mobileNav}
        className={`fixed inset-x-0 top-16 z-40 origin-top border-b border-white/10 bg-[#0b0d12]/98 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav className="wrap flex flex-col gap-1 py-5" aria-label={t.a11y.mobileNav}>
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-lg px-2 py-3 font-mono text-[0.95rem] text-[#c8cede] hover:bg-white/[0.04]"
            >
              {t.nav[id]}
              <span className="text-[#4b5364]" aria-hidden="true">
                →
              </span>
            </a>
          ))}

          <div className="mt-4 flex items-center justify-between gap-3">
            <LangToggle />
            <a
              href={siteConfig.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-ghost flex-1 py-3 text-[0.85rem]"
            >
              <GitHubIcon className="size-4" />
              {t.nav.github}
            </a>
          </div>

          <a href={getDownloadUrl()} download onClick={() => setOpen(false)} className="btn btn-primary mt-2 w-full py-4 text-base">
            {t.hero.download} — v{siteConfig.version}
          </a>
          <p className="mt-1 text-center font-mono text-[0.68rem] text-[#8a93a6]">
            {t.hero.trust.join(' · ')}
          </p>
        </nav>
      </div>
    </>
  );
}
