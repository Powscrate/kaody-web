'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useLocale } from './LocaleProvider';
import { Logo } from './Logo';
import { getDownloadUrl, siteConfig } from '../../site.config';
import { trackDownload } from '../lib/analytics';
import { asset } from '../lib/site';

const SECTIONS = ['features', 'git', 'agents', 'screens', 'install', 'security', 'faq', 'support'] as const;

export function Nav() {
  const { t, locale, setLocale } = useLocale();
  const pathname = usePathname();
  const onHome = pathname === '/';
  const onGuide = pathname.startsWith('/guide');
  const sectionHref = (id: string) => (onHome ? `#${id}` : `${asset('/')}#${id}`);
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
    if (onHome) return;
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
  }, [onHome]);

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
            href={onHome ? '#top' : asset('/')}
            className="group flex shrink-0 items-center gap-2.5 rounded-lg py-1"
            aria-label={`Kaody — ${t.hero.tagline}`}
          >
            <Logo size={30} className="transition-transform duration-300 group-hover:-rotate-6" />
            <span className="font-mono text-[1.02rem] font-bold tracking-tight">Kaody</span>
            <span className="hidden rounded border border-white/10 px-1.5 py-0.5 font-mono text-[0.6rem] text-[#8a93a6] xl:inline">
              v{siteConfig.version}
            </span>
          </a>

          <nav aria-label={t.a11y.mainNav} className="ml-3 hidden items-center gap-0 lg:flex xl:ml-4 xl:gap-0.5">
            {SECTIONS.map((id) => (
              <a
                key={id}
                href={sectionHref(id)}
                aria-current={onHome && active === id ? 'true' : undefined}
                className={`relative whitespace-nowrap rounded-md px-2 py-2 text-[0.8rem] transition-colors xl:px-3 xl:text-[0.86rem] ${
                  onHome && active === id ? 'text-[#e6e8ee]' : 'text-[#8a93a6] hover:text-[#e6e8ee]'
                }`}
              >
                {t.nav[id]}
                {onHome && active === id && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-[#ff7a1a] to-transparent xl:inset-x-3"
                  />
                )}
              </a>
            ))}
            <a
              href={asset('/guide/')}
              aria-current={onGuide ? 'page' : undefined}
              className={`relative whitespace-nowrap rounded-md px-2 py-2 text-[0.8rem] transition-colors xl:px-3 xl:text-[0.86rem] ${
                onGuide ? 'text-[#e6e8ee]' : 'text-[#8a93a6] hover:text-[#e6e8ee]'
              }`}
            >
              {t.nav.guide}
              {onGuide && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-2 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-[#ff7a1a] to-transparent xl:inset-x-3"
                />
              )}
            </a>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <LangToggle className="hidden xs:flex sm:flex" />

            <a
              href={getDownloadUrl()}
              download
              onClick={() => trackDownload('nav')}
              className="btn btn-primary hidden !rounded-lg px-4 py-2.5 text-[0.84rem] sm:inline-flex"
            >
              <span>{t.nav.download}</span>
              <span className="hidden font-mono text-[0.7rem] opacity-70 xl:inline">v{siteConfig.version}</span>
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
              href={sectionHref(id)}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-lg px-2 py-3 font-mono text-[0.95rem] text-[#c8cede] hover:bg-white/[0.04]"
            >
              {t.nav[id]}
              <span className="text-[#4b5364]" aria-hidden="true">
                →
              </span>
            </a>
          ))}
          <a
            href={asset('/guide/')}
            onClick={() => setOpen(false)}
            aria-current={onGuide ? 'page' : undefined}
            className="flex items-center justify-between rounded-lg px-2 py-3 font-mono text-[0.95rem] text-[#c8cede] hover:bg-white/[0.04]"
          >
            {t.nav.guide}
            <span className="text-[#4b5364]" aria-hidden="true">
              →
            </span>
          </a>

          <div className="mt-4 flex items-center justify-between gap-3">
            <LangToggle />
          </div>

          <a
            href={getDownloadUrl()}
            download
            onClick={() => {
              trackDownload('mobile_menu');
              setOpen(false);
            }}
            className="btn btn-primary mt-2 w-full py-4 text-base"
          >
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
