import type { MetadataRoute } from 'next';
import { getBlogPosts, getCaseStudies } from '@/lib/strapi';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://pixelmarketing.pl';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    '',
    '/o-mnie',
    '/uslugi',
    '/uslugi/strony-internetowe',
    '/uslugi/sklepy-ecommerce',
    '/uslugi/pozycjonowanie-seo',
    '/uslugi/kampanie-reklamowe',
    '/uslugi/automatyzacje',
    '/uslugi/agenci-ai',
    '/case-study',
    '/blog',
    '/kontakt',
    '/bezplatna-konsultacja',
    '/polityka-prywatnosci',
  ];

  const pages: MetadataRoute.Sitemap = staticPages.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '/blog' ? 'daily' : 'weekly',
    priority: path === '' ? 1.0 : path.startsWith('/uslugi') ? 0.9 : 0.8,
  }));

  // Blog posts from Strapi
  try {
    const blogRes = await getBlogPosts();
    const posts = blogRes?.data ?? [];
    for (const post of posts) {
      pages.push({
        url: `${SITE_URL}/blog/${post.slug}`,
        lastModified: new Date(post.publishedAt),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  } catch {}

  // Case studies from Strapi
  try {
    const csRes = await getCaseStudies();
    const cases = csRes?.data ?? [];
    for (const cs of cases) {
      pages.push({
        url: `${SITE_URL}/case-study/${cs.slug}`,
        lastModified: new Date(cs.publishedAt),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  } catch {}

  return pages;
}
