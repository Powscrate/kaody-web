import { LandingPage } from './components/LandingPage';
import { dictionaries } from './lib/content/dictionaries';

/**
 * Rendered on the server (static export) so crawlers and no-JS visitors get
 * the full position. The client then swaps language per browser preference.
 */
export default function Page() {
  const en = dictionaries.en;
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: en.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <LandingPage />
    </>
  );
}
