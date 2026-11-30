import type { MetadataRoute } from 'next';
import { posts, site } from '@/lib/content';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPostDate = posts.reduce(
    (latest, post) => (post.date > latest ? post.date : latest),
    posts[0]?.date ?? '2026-01-11'
  );

  return [
    {
      url: `${site.url}/`,
      lastModified: latestPostDate,
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${site.url}/img/mutatina-awards.png`],
    },
    {
      url: `${site.url}/blog/`,
      lastModified: latestPostDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}/`,
      lastModified: post.date,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
      images: [`${site.url}${post.cover}`],
    })),
  ];
}
