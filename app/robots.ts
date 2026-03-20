import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://pixelmarketing.pl';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/dziekujemy'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
