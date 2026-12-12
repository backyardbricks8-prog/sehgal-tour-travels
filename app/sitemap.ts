import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.APP_URL || 'https://sehgaltourandtravels.com';

  return [
    {
      url: siteUrl,
      lastModified: new Date('2026-12-11'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
