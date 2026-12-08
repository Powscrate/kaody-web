'use client';

import { useLocale } from './LocaleProvider';
import { GitHubIcon } from './CodeIcons';
import { siteConfig } from '../../site.config';

export function GithubLink({ className = 'btn btn-ghost', label }: { className?: string; label?: string }) {
  const { t } = useLocale();
  return (
    <a
      href={siteConfig.repoUrl}
      target="_blank"
      rel="noreferrer noopener"
      className={className}
      aria-label={`${label ?? t.hero.github}${t.a11y.external}`}
    >
      <GitHubIcon className="size-[1.1rem]" />
      <span>{label ?? t.hero.github}</span>
      <svg viewBox="0 0 24 24" className="size-3.5 opacity-50" fill="none" aria-hidden="true">
        <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
