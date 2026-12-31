import type { Metadata, Viewport } from 'next';
import './globals.css';
import { dictionaries } from './lib/content/dictionaries';
import { getAbsoluteDownloadUrl, siteConfig } from '../site.config';
import { Analytics } from '@vercel/analytics/next';

const en = dictionaries.en;
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: en.meta.title,
    template: `%s · ${siteConfig.name}`,
  },
  description: en.meta.description,
  applicationName: siteConfig.name,
  keywords: [
    'Kaody',
    'Android code editor',
    'Linux terminal Android',
    'AI coding agent Android',
    'Termux alternative',
    'OpenCode',
    'APK download',
    'code editor for Android',
  ],
  authors: [{ name: 'Kaody contributors' }],
  creator: 'Kaody',
  alternates: {
    canonical: '/',
    languages: { en: '/', fr: '/' },
  },
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    title: en.meta.title,
    description: en.meta.description,
    url: '/',
    locale: 'en_US',
    alternateLocale: 'fr_FR',
    images: [
      {
        url: `${base}/og.png`,
        width: 1200,
        height: 630,
        alt: 'Kaody 1.0 — a code editor, a real Linux terminal and free AI agents for Android',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: en.meta.title,
    description: en.meta.description,
    images: [`${base}/og.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  manifest: `${base}/site.webmanifest`,
  icons: {
    icon: [
      { url: `${base}/icon-192.png`, type: 'image/png', sizes: '192x192' },
      { url: `${base}/icon-512.png`, type: 'image/png', sizes: '512x512' },
      { url: `${base}/favicon.ico`, sizes: 'any' },
    ],
    apple: [{ url: `${base}/apple-touch-icon.png`, sizes: '180x180' }],
  },
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-title': siteConfig.name,
  },
};

export const viewport: Viewport = {
  themeColor: '#0b0d12',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Kaody',
  applicationCategory: 'DeveloperApplication',
  applicationSubCategory: 'Code editor, terminal and AI coding agents',
  operatingSystem: 'Android 8.0+',
  softwareVersion: siteConfig.version,
  fileSize: `${(siteConfig.fileSizeBytes / 1_000_000).toFixed(1)} MB`,
  downloadUrl: getAbsoluteDownloadUrl(),
  installUrl: getAbsoluteDownloadUrl(),
  datePublished: siteConfig.releaseDate,
  description:
    'Kaody is a free Android app combining a professional code editor, a real Linux terminal and free AI coding agents (OpenCode built in; Kilo Code and Cline in one tap).',
  inLanguage: ['en', 'fr'],
  isAccessibleForFree: true,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
  featureList: [
    'Code editor with syntax highlighting and autocomplete',
    'Real Linux terminal with package management',
    'Built-in free AI coding agent (OpenCode), one-tap Kilo Code and Cline',
    'One-tap Git over SSH for GitHub, GitLab and Codeberg',
    'Split view with live web preview',
    'Dark and light themes',
  ],
  author: { '@type': 'Organization', name: 'Kaody', url: siteConfig.siteUrl, email: siteConfig.contactEmail },
  contactPoint: {
    '@type': 'ContactPoint',
    email: siteConfig.contactEmail,
    contactType: 'customer support',
    availableLanguage: ['en', 'fr'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href={`${base}/fonts/inter-latin.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        <link
          rel="preload"
          href={`${base}/fonts/jetbrains-mono-latin.woff2`}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="alternate" hrefLang="en" href="/" />
        <link rel="alternate" hrefLang="fr" href="/" />
        <link rel="alternate" hrefLang="x-default" href="/" />
        <script
          type="application/ld+json"
          // Rich result metadata for the APK listing.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
