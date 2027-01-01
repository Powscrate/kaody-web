import type { Metadata } from 'next';
import { GuidePage } from '../components/GuidePage';
import { guideDictionaries } from '../lib/content/guide';
import { siteConfig } from '../../site.config';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const en = guideDictionaries.en;
const ogImage = `${base}/og.png`;

export const metadata: Metadata = {
  title: en.meta.title,
  description: en.meta.description,
  alternates: {
    canonical: `${base}/guide/`,
    languages: {
      en: `${base}/guide/`,
      fr: `${base}/guide/`,
    },
  },
  openGraph: {
    type: 'article',
    siteName: siteConfig.name,
    title: `${en.meta.title} · ${siteConfig.name}`,
    description: en.meta.description,
    url: `${base}/guide/`,
    locale: 'en_US',
    alternateLocale: 'fr_FR',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — user guide`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${en.meta.title} · ${siteConfig.name}`,
    description: en.meta.description,
    images: [ogImage],
  },
};

export default function GuideRoute() {
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: `${en.meta.title} · ${siteConfig.name}`,
    description: en.meta.description,
    inLanguage: ['en', 'fr'],
    url: `${siteConfig.siteUrl}/guide/`,
    mainEntityOfPage: `${siteConfig.siteUrl}/guide/`,
    dateModified: siteConfig.releaseDate,
    author: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.siteUrl },
    publisher: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.siteUrl },
    about: { '@type': 'SoftwareApplication', name: siteConfig.name, applicationCategory: 'DeveloperApplication' },
    hasPart: en.sections.map((section) => ({
      '@type': 'TechArticle',
      name: section.title,
      url: `${siteConfig.siteUrl}/guide/#${section.id}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <GuidePage />
    </>
  );
}
