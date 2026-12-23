import type { MetadataRoute } from 'next';

import { isLockedSlug } from '@/lib/locked-pages';
import { getCaseStudySlugs } from '@/lib/portfolio-utils';
import { SITE_URL } from '@/lib/site';
import { getPortfolioContent } from '@/sanity/lib';
import { getThoughtsPage } from '@/sanity/lib/thoughts-content';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [content, thoughts] = await Promise.all([getPortfolioContent(), getThoughtsPage()]);
  const slugs = getCaseStudySlugs(content).filter((slug) => !isLockedSlug(slug));

  return [
    { url: SITE_URL, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/cv`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/speaking`, changeFrequency: 'monthly', priority: 0.7 },
    ...slugs.map((slug) => ({
      url: `${SITE_URL}/work/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8
    })),
    ...(thoughts
      ? [
          { url: `${SITE_URL}/unreasonable-amounts`, changeFrequency: 'weekly' as const, priority: 0.7 },
          ...thoughts.posts.map((post) => ({
            url: `${SITE_URL}/unreasonable-amounts/${post.slug}`,
            changeFrequency: 'monthly' as const,
            priority: 0.6
          }))
        ]
      : [])
  ];
}
