'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { LocaleProvider, useLocale } from './LocaleProvider';
import { Nav } from './Nav';
import { Footer } from './Footer';
import { MobileDownloadBar } from './MobileDownloadBar';
import { DownloadButton } from './Downloads';
import { CopyButton } from './Install';
import { Logo } from './Logo';
import {
  guideDictionaries,
  type GuideBlock,
  type GuideIconName,
  type GuideSection,
} from '../lib/content/guide';
import { asset } from '../lib/site';
import { apkFileName, siteConfig } from '../../site.config';

/* ─────────────────────────────────────────────────────────────────────────────
   Tokens & inline formatting
   ───────────────────────────────────────────────────────────────────────────── */

const TOKENS: Record<string, string> = {
  version: siteConfig.version,
  fileSize: siteConfig.fileSize,
  apk: apkFileName,
  minAndroid: siteConfig.minAndroid,
  contact: siteConfig.contactEmail,
  sha256: siteConfig.sha256,
  cert: siteConfig.signerCertSha256,
  virusTotal: siteConfig.virusTotalUrl,
};

function fillTokens(text: string): string {
  return text.replace(/\{\{(\w+)\}\}/g, (match, key: string) => TOKENS[key] ?? match);
}

/** Renders `**bold**`, `` `code` `` and `[label](href)`; tokens are filled first. */
function RichText({ text }: { text: string }) {
  const filled = fillTokens(text);
  const parts = filled
    .split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g)
    .filter((part) => part.length > 0);

  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={i} className="font-semibold text-[#eef0f5]">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={i}
              className="rounded border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.84em] text-[#ffc397]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          const label = link[1];
          let href = link[2];
          const external = /^https?:\/\//.test(href);
          if (href.startsWith('/')) href = asset(href);
          const className =
            'text-[#ffb37a] underline decoration-[#ff7a1a]/40 underline-offset-2 transition-colors hover:text-[#ffd0a8]';
          return external ? (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={className}>
              {label}
            </a>
          ) : (
            <a key={i} href={href} className={className}>
              {label}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Icons
   ───────────────────────────────────────────────────────────────────────────── */

const ICON_PATHS: Record<GuideIconName, ReactNode> = {
  agent: (
    <>
      <rect x="4.5" y="8" width="15" height="11.5" rx="3" />
      <path d="M12 4v4M9 13.2h.01M15 13.2h.01M9.5 16.5h5" />
    </>
  ),
  check: <path d="m4.5 12.5 5 5L19.5 7" />,
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2.4" />
      <path d="M15 6.5V5.8A2.8 2.8 0 0 0 12.2 3H5.8A2.8 2.8 0 0 0 3 5.8v6.4A2.8 2.8 0 0 0 5.8 15h.7" />
    </>
  ),
  download: (
    <>
      <path d="M12 3.5v11M7.6 10.4l4.4 4.4 4.4-4.4" />
      <path d="M4.5 17.2v1.5a1.8 1.8 0 0 0 1.8 1.8h11.4a1.8 1.8 0 0 0 1.8-1.8v-1.5" />
    </>
  ),
  file: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5" />
    </>
  ),
  folder: (
    <path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.3h7a2 2 0 0 1 2 2v7.7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z" />
  ),
  git: (
    <>
      <circle cx="6.5" cy="5.5" r="2.2" />
      <circle cx="6.5" cy="18.5" r="2.2" />
      <circle cx="17.5" cy="9" r="2.2" />
      <path d="M6.5 7.7v8.6M17.5 11.2c0 3.3-4 3.3-8.5 4.6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.6 9.3a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.2 1-1.2 1.9M12 16.6v.2" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5M12 7.8v.2" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15.5" r="3.5" />
      <path d="m10.7 13 8-8M16 7.7l2.3 2.3M13.8 9.9l2 2" />
    </>
  ),
  keyboard: (
    <>
      <rect x="2.8" y="6" width="18.4" height="12" rx="2.4" />
      <path d="M6.5 10h.01M10 10h.01M13.5 10h.01M17 10h.01M7 14h10" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3.5 8.5 4.5L12 12.5 3.5 8Z" />
      <path d="m4.3 12.2 7.7 4 7.7-4M4.3 16l7.7 4 7.7-4" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.4" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.2" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.4" />
      <path d="m4 7.5 8 5.5 8-5.5" />
    </>
  ),
  package: (
    <>
      <path d="M12 3.2 20 7.5v9L12 20.8 4 16.5v-9Z" />
      <path d="m4.3 7.6 7.7 4.2 7.7-4.2M12 11.8v8.8M8 5.3l8 4.4" />
    </>
  ),
  play: (
    <path d="M7.5 5.2v13.6a.6.6 0 0 0 .9.5l10.8-6.8a.6.6 0 0 0 0-1L8.4 4.7a.6.6 0 0 0-.9.5Z" />
  ),
  refresh: (
    <>
      <path d="M20 11a8 8 0 0 0-14.6-4.5L4 8M4 4.5V8h3.5" />
      <path d="M4 13a8 8 0 0 0 14.6 4.5L20 16M20 19.5V16h-3.5" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m15.5 15.5 4.8 4.8" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19 12a7 7 0 0 0-.1-1.2l1.8-1.4-1.8-3.1-2.2.9a7 7 0 0 0-2-1.2L14.3 3h-3.6l-.4 2.4a7 7 0 0 0-2 1.2l-2.2-.9-1.8 3.1 1.8 1.4a7.2 7.2 0 0 0 0 2.4l-1.8 1.4 1.8 3.1 2.2-.9a7 7 0 0 0 2 1.2l.4 2.4h3.6l.4-2.4a7 7 0 0 0 2-1.2l2.2.9 1.8-3.1-1.8-1.4c.06-.4.1-.8.1-1.2Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.2 19.5 6v5.6c0 4.2-3 7.4-7.5 9.2-4.5-1.8-7.5-5-7.5-9.2V6Z" />
      <path d="m8.7 12.2 2.3 2.3 4.3-4.5" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </>
  ),
  spark: (
    <path d="M12 3.2c.7 4.6 2.9 6.8 7.5 7.5-4.6.7-6.8 2.9-7.5 7.5-.7-4.6-2.9-6.8-7.5-7.5 4.6-.7 6.8-2.9 7.5-7.5Z" />
  ),
  storage: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
      <path d="M4.5 5.5v6.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V5.5M4.5 12v6.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V12" />
    </>
  ),
  terminal: <path d="m5 7 5 5-5 5M12 17h7" />,
  warn: (
    <>
      <path d="M10.3 4 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4.5M12 16.8v.2" />
    </>
  ),
  wrench: (
    <path d="M14.5 6.5a4.5 4.5 0 0 0-6 5.9L3.5 17.4a1.8 1.8 0 0 0 2.6 2.6l5-5a4.5 4.5 0 0 0 5.9-6l-2.7 2.7-2.5-2.5Z" />
  ),
  x: <path d="m6 6 12 12M18 6 6 18" />,
};

function Icon({ name, className = 'size-5' }: { name: GuideIconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {ICON_PATHS[name]}
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Blocks
   ───────────────────────────────────────────────────────────────────────────── */

type CopyLabels = { copy: string; copied: string };

function CodeBlock({
  title,
  code,
  caption,
  labels,
}: {
  title?: string;
  code: string;
  caption?: string;
  labels: CopyLabels;
}) {
  const lines = code.split('\n');
  const filledTitle = title ? fillTokens(title) : '';
  return (
    <figure className="min-w-0">
      <div className="terminal overflow-hidden">
        <div className="terminal-bar justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              <span className="terminal-dot" />
              <span className="terminal-dot" />
              <span className="terminal-dot" />
            </span>
            {filledTitle && (
              <span className="truncate font-mono text-[0.7rem] text-[#8a93a6]">{filledTitle}</span>
            )}
          </span>
          <CopyButton
            value={code}
            labels={labels}
            label={filledTitle ? `${labels.copy} — ${filledTitle}` : labels.copy}
          />
        </div>
        <pre
          className="terminal-body overflow-x-auto p-4 text-[0.76rem] leading-[1.75] sm:p-5 sm:text-[0.8rem]"
          tabIndex={0}
        >
          <code className="block min-w-max">
            {lines.map((line, i) => (
              <span
                key={i}
                className={`block ${line.trimStart().startsWith('#') ? 'text-[#6f7789]' : 'text-[#d5dae4]'}`}
              >
                {line.length ? line : '\u00a0'}
              </span>
            ))}
          </code>
        </pre>
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-[0.78rem] leading-relaxed text-[#8a93a6]">
          <RichText text={caption} />
        </figcaption>
      )}
    </figure>
  );
}

function BlockView({ block, copy }: { block: GuideBlock; copy: CopyLabels }) {
  switch (block.kind) {
    case 'p':
      return (
        <p className="text-[0.93rem] leading-[1.8] text-[#b3bccd]">
          <RichText text={block.text} />
        </p>
      );

    case 'steps':
      return (
        <div>
          <ol className="space-y-3">
            {block.items.map((item, i) => (
              <li key={i} className="card flex items-start gap-3.5 p-4 sm:gap-4 sm:p-5">
                <span
                  className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-[#ff7a1a]/25 bg-[#ff7a1a]/10 font-mono text-[0.7rem] font-semibold text-[#ff9a52]"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <h4 className="font-mono text-[0.9rem] font-semibold leading-snug tracking-tight text-[#eef0f5] sm:text-[0.95rem]">
                    {fillTokens(item.title)}
                  </h4>
                  <p className="mt-1.5 text-[0.87rem] leading-relaxed text-[#9aa3b5]">
                    <RichText text={item.text} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
          {block.note && (
            <p className="mt-3 text-[0.8rem] leading-relaxed text-[#6f7789]">
              <RichText text={block.note} />
            </p>
          )}
        </div>
      );

    case 'list': {
      const variant = block.variant ?? 'dot';
      return (
        <ul className="grid gap-2.5">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-[#b3bccd]">
              {variant === 'dot' ? (
                <span
                  aria-hidden="true"
                  className="mt-[0.62rem] size-1.5 shrink-0 rounded-full bg-[#ff7a1a]"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border ${
                    variant === 'check'
                      ? 'border-[#3ddc84]/25 bg-[#3ddc84]/[0.08] text-[#3ddc84]'
                      : 'border-[#ff7a1a]/25 bg-[#ff7a1a]/[0.08] text-[#ff9a52]'
                  }`}
                >
                  <Icon name={variant === 'check' ? 'check' : 'x'} className="size-3" />
                </span>
              )}
              <span className="min-w-0">
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    }

    case 'cards':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {block.items.map((item, i) => (
            <div key={i} className="card card-hover p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <span className="icon-tile !size-10 shrink-0 !rounded-lg" aria-hidden="true">
                  <Icon name={item.icon ?? 'spark'} className="size-[1.15rem]" />
                </span>
                <h4 className="font-mono text-[0.9rem] font-semibold leading-snug tracking-tight text-[#eef0f5]">
                  {fillTokens(item.title)}
                </h4>
              </div>
              <p className="mt-3 text-[0.86rem] leading-relaxed text-[#9aa3b5]">
                <RichText text={item.text} />
              </p>
              {item.meta && (
                <p className="mt-2 font-mono text-[0.66rem] text-[#6f7789]">
                  <RichText text={item.meta} />
                </p>
              )}
            </div>
          ))}
        </div>
      );

    case 'table':
      return (
        <figure className="min-w-0">
          <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#0d1016]">
            <table className="w-full min-w-[34rem] border-collapse text-left text-[0.84rem]">
              <thead>
                <tr className="bg-white/[0.03]">
                  {block.head.map((cell, i) => (
                    <th
                      key={i}
                      scope="col"
                      className="border-b border-white/[0.08] px-3.5 py-3 font-mono text-[0.66rem] font-medium uppercase tracking-[0.12em] text-[#8a93a6]"
                    >
                      {fillTokens(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, r) => (
                  <tr key={r} className="align-top">
                    {row.map((cell, c) => (
                      <td
                        key={c}
                        className={`border-t border-white/[0.06] px-3.5 py-3 leading-relaxed first:border-t-0 ${
                          c === 0 ? 'text-[#dfe3ec]' : 'text-[#9aa3b5]'
                        } ${r === 0 ? '!border-t-0' : ''}`}
                      >
                        <RichText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <figcaption className="mt-2.5 text-[0.78rem] leading-relaxed text-[#8a93a6]">
              <RichText text={block.caption} />
            </figcaption>
          )}
        </figure>
      );

    case 'code':
      return (
        <CodeBlock
          title={block.title}
          code={fillTokens(block.code)}
          caption={block.caption}
          labels={copy}
        />
      );

    case 'keys':
      return (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {block.items.map((item, i) => (
            <div
              key={i}
              className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2.5"
            >
              <kbd className="font-mono text-[0.7rem] font-medium text-[#ffb37a]">{item.keys}</kbd>
              <span className="text-[0.78rem] leading-snug text-[#9aa3b5]">{item.label}</span>
            </div>
          ))}
        </div>
      );

    case 'callout': {
      const styles = {
        tip: {
          wrap: 'border-[#3ddc84]/25 bg-[#3ddc84]/[0.055]',
          tile: 'border-[#3ddc84]/25 bg-[#3ddc84]/[0.1] text-[#86f2b9]',
        },
        warn: {
          wrap: 'border-[#ff7a1a]/30 bg-[#ff7a1a]/[0.06]',
          tile: 'border-[#ff7a1a]/30 bg-[#ff7a1a]/[0.1] text-[#ffb37a]',
        },
        info: {
          wrap: 'border-white/[0.1] bg-white/[0.03]',
          tile: 'border-white/[0.12] bg-white/[0.05] text-[#c8cede]',
        },
      } as const;
      const style = styles[block.variant];
      const icon: GuideIconName = block.variant === 'tip' ? 'spark' : block.variant === 'warn' ? 'warn' : 'info';
      return (
        <aside className={`flex items-start gap-3.5 rounded-xl border p-4 sm:p-5 ${style.wrap}`}>
          <span
            className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border ${style.tile}`}
            aria-hidden="true"
          >
            <Icon name={icon} className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[0.88rem] font-semibold tracking-tight text-[#eef0f5]">
              {fillTokens(block.title)}
            </p>
            <p className="mt-1.5 text-[0.87rem] leading-relaxed text-[#b3bccd]">
              <RichText text={block.text} />
            </p>
          </div>
        </aside>
      );
    }

    case 'faq':
      return (
        <div className="divide-y divide-white/[0.07] rounded-xl border border-white/[0.08] bg-[#0d1016] px-4 sm:px-5">
          {block.items.map((item, i) => (
            <details key={i} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-mono text-[0.86rem] font-medium tracking-tight text-[#e6e8ee] transition-colors hover:text-white [&::-webkit-details-marker]:hidden">
                <span>{fillTokens(item.q)}</span>
                <span
                  aria-hidden="true"
                  className="relative grid size-7 shrink-0 place-items-center rounded-md border border-white/10 text-[#8a93a6] transition-colors group-open:border-[#ff7a1a]/40 group-open:bg-[#ff7a1a]/10 group-open:text-[#ff9a52]"
                >
                  <span className="absolute h-[1.5px] w-3 rounded bg-current" />
                  <span className="absolute h-3 w-[1.5px] rounded bg-current transition-transform duration-200 group-open:rotate-90 group-open:opacity-0" />
                </span>
              </summary>
              <p className="pb-4 pr-6 text-[0.86rem] leading-relaxed text-[#9aa3b5]">
                <RichText text={item.a} />
              </p>
            </details>
          ))}
        </div>
      );
  }
}

/* ─────────────────────────────────────────────────────────────────────────────
   Sections & table of contents
   ───────────────────────────────────────────────────────────────────────────── */

function Figures({ figures }: { figures: GuideSection['figures'] }) {
  if (!figures || figures.length === 0) return null;
  const multiple = figures.length > 1;
  return (
    <div className={`mt-7 grid gap-6 ${multiple ? 'sm:grid-cols-2' : ''}`}>
      {figures.map((fig) => (
        <figure key={fig.src} className="flex min-w-0 flex-col items-center sm:items-start">
          <div className={`${multiple ? 'w-[11.5rem] sm:w-[12.5rem]' : 'w-[13.5rem] sm:w-[15rem]'} max-w-full`}>
            <div className="phone">
              <div className="phone-screen">
                <img
                  src={asset(fig.src)}
                  alt={fig.alt}
                  width={738}
                  height={1600}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
          <figcaption className="mt-3 max-w-[30ch] text-center text-[0.78rem] leading-relaxed text-[#8a93a6] sm:text-left">
            <RichText text={fig.caption} />
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function TocLinks({
  sections,
  active,
  onNavigate,
  compact = false,
}: {
  sections: GuideSection[];
  active: string;
  onNavigate?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  compact?: boolean;
}) {
  return (
    <ol className={compact ? 'grid gap-0.5 sm:grid-cols-2' : 'space-y-0.5'}>
      {sections.map((section, i) => {
        const isActive = active === section.id;
        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={onNavigate}
              aria-current={isActive ? 'location' : undefined}
              className={`flex items-baseline gap-2.5 border-l-2 py-1.5 pl-3 text-[0.8rem] leading-snug transition-colors ${
                isActive
                  ? 'border-[#ff7a1a] text-[#eef0f5]'
                  : 'border-transparent text-[#8a93a6] hover:border-white/20 hover:text-[#e6e8ee]'
              }`}
            >
              <span
                className={`font-mono text-[0.62rem] tabular-nums ${
                  isActive ? 'text-[#ff9a52]' : 'text-[#5b6475]'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>{section.short}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Page
   ───────────────────────────────────────────────────────────────────────────── */

function SkipLink() {
  const { t } = useLocale();
  return (
    <a
      href="#main"
      className="sr-only z-[60] rounded-md bg-[#ff7a1a] px-4 py-2 font-mono text-sm font-semibold text-[#190b02] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      {t.a11y.skip}
    </a>
  );
}

function GuideShell() {
  const { locale, t } = useLocale();
  const guide = guideDictionaries[locale];
  const { sections } = guide;
  const [active, setActive] = useState<string>('');
  const copy: CopyLabels = guide.copy;

  // Keep the tab title and description in the active language. The title is
  // re-applied if Next.js hydration restores the static <title> after mount.
  useEffect(() => {
    const title = `${guide.meta.title} · ${siteConfig.name}`;
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', guide.meta.description);
    return () => observer.disconnect();
  }, [guide]);

  // Scroll spy: highlight the chapter whose top passed the header.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = sections[0]?.id ?? '';
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= 180) current = section.id;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        current = sections[sections.length - 1]?.id ?? current;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sections]);

  const closeDetails = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.closest('details')?.removeAttribute('open');
  };

  return (
    <>
      <SkipLink />
      <Nav />
      <main id="main">
        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section id="top" aria-labelledby="guide-title" className="relative overflow-hidden pt-24 pb-12 sm:pt-32 lg:pb-16">
          <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-50" />
          <div
            aria-hidden="true"
            className="glow-orb right-[-10%] top-4 h-[24rem] w-[24rem] bg-[#ff7a1a]/[0.15] sm:h-[32rem] sm:w-[32rem]"
          />
          <div
            aria-hidden="true"
            className="glow-orb left-[-8%] top-1/2 h-56 w-56 bg-[#6fe8ff]/[0.06]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#0b0d12]"
          />

          <div className="wrap relative">
            <nav aria-label={guide.hero.breadcrumbAria} className="mb-7">
              <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] text-[#6f7789]">
                <li>
                  <a href={asset('/')} className="transition-colors hover:text-[#c8cede]">
                    {guide.hero.breadcrumbHome}
                  </a>
                </li>
                <li aria-hidden="true" className="text-[#3a4150]">
                  /
                </li>
                <li className="text-[#c8cede]" aria-current="page">
                  {guide.hero.breadcrumbCurrent}
                </li>
              </ol>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              <div className="min-w-0">
                <p className="eyebrow">{fillTokens(guide.hero.eyebrow)}</p>
                <h1
                  id="guide-title"
                  className="mt-4 font-mono text-[clamp(2.2rem,5.5vw,3.9rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#f3f5f9]"
                >
                  {fillTokens(guide.hero.title)}{' '}
                  <span className="text-heat">{fillTokens(guide.hero.titleAccent)}</span>
                </h1>
                <p className="lead mt-5 text-[0.98rem] sm:text-[1.02rem]">{fillTokens(guide.hero.lede)}</p>

                <ul className="mt-5 flex flex-wrap items-center gap-2">
                  {guide.hero.chips.map((chip) => (
                    <li key={chip} className="chip">
                      {fillTokens(chip)}
                    </li>
                  ))}
                </ul>

                <div id="hero-cta" className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <DownloadButton size="lg" withMeta source="guide_hero" />
                  <a href="#demarrage" className="btn btn-ghost w-full py-4 sm:w-auto">
                    {guide.hero.secondaryCta}
                    <svg viewBox="0 0 24 24" className="size-3.5 opacity-70" fill="none" aria-hidden="true">
                      <path
                        d="M12 5v14m0 0-5.5-5.5M12 19l5.5-5.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="relative mx-auto w-[13.5rem] max-w-full sm:w-[15.5rem] lg:w-[16.5rem]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-8 rounded-[2.5rem] bg-[radial-gradient(55%_55%_at_50%_45%,rgba(255,122,26,0.2),transparent_72%)] blur-2xl"
                />
                <div className="phone relative">
                  <div className="phone-screen">
                    <img
                      src={asset(guide.hero.screenshotSrc)}
                      alt={guide.hero.screenshotAlt}
                      width={738}
                      height={1600}
                      fetchPriority="high"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Quick start tiles ────────────────────────────────────────── */}
        <section
          aria-labelledby="start-title"
          className="relative border-y border-white/[0.06] bg-[#090b10] py-12 sm:py-14"
        >
          <div className="wrap">
            <p className="eyebrow">{guide.start.eyebrow}</p>
            <div className="mt-3 flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
              <h2
                id="start-title"
                className="font-mono text-[clamp(1.5rem,3vw,2rem)] font-bold leading-tight tracking-[-0.03em] text-[#eef0f5]"
              >
                {guide.start.title}
              </h2>
              <p className="max-w-xl text-[0.88rem] leading-relaxed text-[#8a93a6]">{guide.start.sub}</p>
            </div>

            <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {guide.start.items.map((item, i) => (
                <li key={item.href} className="h-full">
                  <a href={item.href} className="card card-hover group flex h-full flex-col p-4 sm:p-5">
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[#ff9a52]">
                        {String(i + 1).padStart(2, '0')} · {item.label}
                      </span>
                      <svg
                        viewBox="0 0 24 24"
                        className="size-4 shrink-0 text-[#5b6475] transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#ff9a52]"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M5 12h14m0 0-5-5m5 5-5 5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="mt-3 block font-mono text-[0.98rem] font-semibold tracking-tight text-[#eef0f5]">
                      {item.title}
                    </span>
                    <span className="mt-2 block text-[0.83rem] leading-relaxed text-[#9aa3b5]">
                      <RichText text={item.text} />
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Guide body: sticky TOC + chapters ────────────────────────── */}
        <div className="wrap py-12 sm:py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[16rem_minmax(0,1fr)] xl:gap-16">
            {/* Desktop TOC */}
            <aside className="hidden lg:block">
              <nav
                aria-label={guide.toc.title}
                className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-4 pr-2"
              >
                <p className="eyebrow">{guide.toc.title}</p>
                <div className="mt-4">
                  <TocLinks sections={sections} active={active} />
                </div>
                <a
                  href="#top"
                  className="mt-5 inline-flex items-center gap-2 pl-3 font-mono text-[0.72rem] text-[#6f7789] transition-colors hover:text-[#ffb37a]"
                >
                  <svg viewBox="0 0 24 24" className="size-3.5" fill="none" aria-hidden="true">
                    <path
                      d="M12 19V5m0 0-5.5 5.5M12 5l5.5 5.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {guide.toc.backToTop}
                </a>
              </nav>
            </aside>

            <div className="min-w-0">
              {/* Mobile TOC */}
              <details className="group card mb-10 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">
                    <span className="block font-mono text-[0.86rem] font-semibold tracking-tight text-[#eef0f5]">
                      {guide.toc.mobileTitle}
                    </span>
                    <span className="mt-0.5 block font-mono text-[0.66rem] text-[#6f7789]">
                      {guide.toc.mobileHint}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 text-[#c8cede] transition-transform duration-200 group-open:rotate-180"
                  >
                    <svg viewBox="0 0 24 24" className="size-4" fill="none">
                      <path
                        d="m6 9 6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </summary>
                <div className="border-t border-white/[0.07] p-3">
                  <TocLinks sections={sections} active={active} onNavigate={closeDetails} compact />
                </div>
              </details>

              {/* Chapters */}
              <div className="space-y-16 sm:space-y-20">
                {sections.map((section, index) => (
                  <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={`${section.id}-title`}
                    className="scroll-mt-24"
                  >
                    <p className="eyebrow">
                      <span className="text-[#5b6475]">{String(index + 1).padStart(2, '0')}</span>
                      <span>{section.eyebrow.replace(/^(Chapter|Chapitre)\s+\d+\s*·?\s*/i, '') || section.eyebrow}</span>
                    </p>
                    <h2
                      id={`${section.id}-title`}
                      className="mt-3 font-mono text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.12] tracking-[-0.035em] text-[#f3f5f9]"
                    >
                      {section.title}
                    </h2>
                    <p className="lead mt-4 text-[0.95rem] sm:text-[1rem]">{section.lede}</p>

                    <Figures figures={section.figures} />

                    <div className="mt-8 space-y-6">
                      {section.blocks.map((block, i) => (
                        <BlockView key={i} block={block} copy={copy} />
                      ))}
                    </div>

                    {index < sections.length - 1 && (
                      <div aria-hidden="true" className="mt-12 h-px w-full bg-gradient-to-r from-white/[0.09] via-white/[0.04] to-transparent" />
                    )}
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Final CTA ────────────────────────────────────────────────── */}
        <section aria-labelledby="cta-title" className="relative overflow-hidden py-[clamp(4.5rem,9vw,8rem)]">
          <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-40" />
          <div
            aria-hidden="true"
            className="glow-orb left-1/2 top-1/2 h-[28rem] w-[42rem] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 bg-[#ff7a1a]/[0.16]"
          />
          <div className="wrap relative">
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[#ff7a1a]/25 bg-[linear-gradient(160deg,#1b1410_0%,#12151c_45%,#0e1116_100%)] px-6 py-12 text-center shadow-[0_40px_120px_-40px_rgba(255,122,26,0.5)] sm:px-12 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff7a1a] to-transparent opacity-70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full bg-[#ff7a1a]/10 blur-2xl"
              />
              <div className="mx-auto mb-5 flex w-fit items-center justify-center">
                <Logo size={56} detailed title="Kaody" />
              </div>
              <p className="eyebrow">{guide.cta.eyebrow}</p>
              <h2
                id="cta-title"
                className="mx-auto mt-3 max-w-2xl font-mono text-[clamp(1.8rem,4.4vw,2.9rem)] font-bold leading-tight tracking-tight text-[#f3f5f9]"
              >
                {guide.cta.title}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-[0.95rem] leading-relaxed text-[#9aa3b5]">
                {fillTokens(guide.cta.sub)}
              </p>
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <DownloadButton size="xl" className="!py-5 !text-base sm:!text-lg" source="guide_cta">
                  {t.hero.download}
                </DownloadButton>
              </div>
              <p className="mt-6 font-mono text-[0.7rem] tracking-wide text-[#6f7789]">
                {t.hero.trust.join(' · ')}
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileDownloadBar />
    </>
  );
}

export function GuidePage() {
  return (
    <LocaleProvider>
      <GuideShell />
    </LocaleProvider>
  );
}
