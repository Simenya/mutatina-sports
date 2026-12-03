import type { MetadataRoute } from 'next';
import { posts, site, team } from '@/lib/content';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteLastModified = '2026-12-03';
  const latestPostDate = posts.reduce(
    (latest, post) =>
      post.date && post.date > latest ? post.date : latest,
    posts[0]?.date ?? '2026-01-11'
  );
  const teamImages = team.map((member) => `${site.url}${member.image}`);

  return [
    {
      url: `${site.url}/`,
      lastModified: siteLastModified,
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${site.url}/img/mut256.webp`],
    },
    {
      url: `${site.url}/team/`,
      lastModified: siteLastModified,
      changeFrequency: 'yearly',
      priority: 0.7,
      images: teamImages,
    },
    {
      url: `${site.url}/blog/`,
      lastModified: latestPostDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}/`,
      lastModified: post.date ?? siteLastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
      images: [`${site.url}${post.cover}`],
    })),
  ];
}
