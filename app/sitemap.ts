import type { MetadataRoute } from 'next';
import { siteConfig } from '../site.config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.siteUrl}/`,
      lastModified: new Date(siteConfig.releaseDate),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteConfig.siteUrl}/guide/`,
      lastModified: new Date(siteConfig.releaseDate),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];
}
