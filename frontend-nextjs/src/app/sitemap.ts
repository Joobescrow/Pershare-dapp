import type { MetadataRoute } from 'next';

// Pages publiques de PerShare (18/12/2026).
const PAGES: [string, number][] = [
  ['', 1], ['/app', 0.8], ['/how-pools-work', 0.8], ['/faq', 0.7], ['/security', 0.8],
  ['/whitepaper', 0.6], ['/roadmap', 0.6], ['/risks', 0.5], ['/terms', 0.3], ['/privacy', 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, priority]) => ({
    url: `https://www.pershare.org${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority,
  }));
}
