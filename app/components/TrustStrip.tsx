'use client';

import { useLocale } from './LocaleProvider';
import {
  BashIcon,
  CssIcon,
  GitIcon,
  GoIcon,
  HtmlIcon,
  JsIcon,
  NodeIcon,
  PythonIcon,
  RustIcon,
  TsIcon,
} from './CodeIcons';

type Mark = (p: { className?: string }) => React.ReactElement;

/** Label → glyph(s). HTML/CSS gets two marks in one chip. */
const MARKS: Record<string, Mark[]> = {
  JavaScript: [JsIcon],
  TypeScript: [TsIcon],
  Python: [PythonIcon],
  Rust: [RustIcon],
  Go: [GoIcon],
  Bash: [BashIcon],
  'HTML / CSS': [HtmlIcon, CssIcon],
  'Node.js': [NodeIcon],
  Git: [GitIcon],
};

function Row({ labels, hidden = false }: { labels: readonly string[]; hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-2 pr-2">
      {labels.map((label) => (
        <li key={label}>
          <span className="group flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.015] px-3 py-2 text-[#8a93a6] transition-colors hover:border-white/15 hover:text-[#e6e8ee]">
            <span className="flex items-center gap-1 text-[#aab2c2] transition-colors group-hover:text-[#ff7a1a]">
              {(MARKS[label] ?? [BashIcon]).map((Icon, k) => (
                <Icon key={k} className="size-[1.05rem]" />
              ))}
            </span>
            <span className="whitespace-nowrap font-mono text-[0.72rem] sm:text-[0.76rem]">{label}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function TrustStrip() {
  const { t } = useLocale();

  return (
    <section aria-label={t.trust.label} className="relative border-y border-white/[0.06] bg-[#0a0c11]/60">
      <div className="wrap flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-6 sm:py-4">
        <p className="shrink-0 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-[#6f7789]">{t.trust.label}</p>
        <div className="marquee relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_88%,transparent)] sm:[mask-image:linear-gradient(90deg,transparent,#000_2%,#000_82%,transparent)]">
          <div className="marquee-track !animate-[marquee_64s_linear_infinite]">
            <Row labels={t.trust.items} />
            <Row labels={t.trust.items} hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
