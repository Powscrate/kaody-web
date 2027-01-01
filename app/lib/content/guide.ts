import type { Locale } from './dictionaries';
import { guideEn } from './guide.en';
import { guideFr } from './guide.fr';

/**
 * Guide page content. `guideEn` and `guideFr` both implement `GuideContent`,
 * so TypeScript guarantees that both languages stay in sync.
 *
 * Rich text fields accept a tiny inline markup parsed by GuidePage:
 *   **bold**   `code`   [label](href)
 * Tokens are filled from site.config.ts: {{version}} {{fileSize}} {{apk}}
 * {{minAndroid}} {{contact}} {{sha256}} {{cert}} {{virusTotal}}
 */

export type GuideIconName =
  | 'agent'
  | 'check'
  | 'copy'
  | 'download'
  | 'file'
  | 'folder'
  | 'git'
  | 'globe'
  | 'help'
  | 'info'
  | 'key'
  | 'keyboard'
  | 'layers'
  | 'lock'
  | 'mail'
  | 'package'
  | 'play'
  | 'refresh'
  | 'search'
  | 'settings'
  | 'shield'
  | 'sliders'
  | 'spark'
  | 'storage'
  | 'terminal'
  | 'warn'
  | 'wrench'
  | 'x';

export type GuideCalloutVariant = 'tip' | 'warn' | 'info';
export type GuideListVariant = 'check' | 'dot' | 'cross';

export type GuideBlock =
  | { kind: 'p'; text: string }
  | { kind: 'steps'; items: { title: string; text: string }[]; note?: string }
  | { kind: 'list'; variant?: GuideListVariant; items: string[] }
  | { kind: 'cards'; items: { icon?: GuideIconName; title: string; text: string; meta?: string }[] }
  | { kind: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { kind: 'code'; title?: string; code: string; caption?: string }
  | { kind: 'keys'; items: { keys: string; label: string }[] }
  | { kind: 'callout'; variant: GuideCalloutVariant; title: string; text: string }
  | { kind: 'faq'; items: { q: string; a: string }[] };

export type GuideFigure = { src: string; alt: string; caption: string };

export type GuideSection = {
  id: string;
  short: string;
  eyebrow: string;
  title: string;
  lede: string;
  figures?: GuideFigure[];
  blocks: GuideBlock[];
};

export type GuideContent = {
  meta: { title: string; description: string };
  hero: {
    breadcrumbAria: string;
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    lede: string;
    chips: string[];
    secondaryCta: string;
    screenshotSrc: string;
    screenshotAlt: string;
  };
  start: {
    eyebrow: string;
    title: string;
    sub: string;
    items: { href: string; label: string; title: string; text: string }[];
  };
  toc: { title: string; mobileTitle: string; mobileHint: string; backToTop: string };
  copy: { copy: string; copied: string };
  sections: GuideSection[];
  cta: { eyebrow: string; title: string; sub: string };
};

export const guideDictionaries: Record<Locale, GuideContent> = {
  en: guideEn,
  fr: guideFr,
};
