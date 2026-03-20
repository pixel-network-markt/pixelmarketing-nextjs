import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBlogPost, getBlogSlugs, strapiMediaUrl } from '@/lib/strapi';

export const revalidate = 3600;

export async function generateStaticParams() {
  const res = await getBlogSlugs();
  const posts = res?.data ?? [];
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const res = await getBlogPost(slug);
  const article = res?.data?.[0];
  if (!article) return { title: 'Nie znaleziono | Pixel Marketing' };
  return {
    title: article.seo_title || `${article.title} | Blog | Pixel Marketing`,
    description: article.seo_description || article.excerpt,
  };
}

const categoryLabels: Record<string, string> = {
  'strony-www': 'Strony WWW',
  seo: 'SEO',
  marketing: 'Marketing',
  automatyzacje: 'Automatyzacje',
  ai: 'AI',
  'e-commerce': 'E-commerce',
  poradnik: 'Poradnik',
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const res = await getBlogPost(slug);
  const article = res?.data?.[0];
  if (!article) notFound();

  const coverUrl = article.cover?.url ? strapiMediaUrl(article.cover.url) : null;
  const coverAlt = article.cover?.alternativeText || article.title;
  const categoryName = article.category ? categoryLabels[article.category] : null;
  const authorName = article.author || 'Paweł Worwa';

  // Strapi blocks content → render as HTML
  // For now we handle blocks as stringified content; for full blocks rendering install @strapi/blocks-react-renderer
  const contentHtml = typeof article.content === 'string'
    ? article.content
    : ''; // blocks content requires @strapi/blocks-react-renderer

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/blog" className="inline-flex items-center gap-2 text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3 hover:underline">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Blog
          </Link>
          {categoryName && (
            <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3">{categoryName}</p>
          )}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold mb-6">{article.title}</h1>
          <div className="flex items-center justify-center gap-4 text-sm text-brand-gray">
            <span>{authorName}</span>
            <span>&middot;</span>
            <time dateTime={article.publishedAt}>
              {new Date(article.publishedAt).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })}
            </time>
          </div>
        </div>
      </section>

      {/* ===== COVER IMAGE ===== */}
      {coverUrl && (
        <section className="bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
            <img
              src={coverUrl}
              alt={coverAlt}
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
        </section>
      )}

      {/* ===== ARTICLE CONTENT ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {contentHtml ? (
            <div
              className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:font-bold prose-a:text-brand-cyan prose-a:no-underline hover:prose-a:underline"
              dangerouslySetInnerHTML={{ __html: contentHtml }}
            />
          ) : (
            <p className="text-brand-gray text-center">Treść artykułu niedostępna.</p>
          )}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 bg-brand-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-heading font-bold mb-4">Potrzebujesz pomocy z marketingiem?</h2>
          <p className="text-brand-gray mb-8">Napisz do mnie — odpowiem w ciągu 24h z bezpłatną wyceną.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/kontakt" className="btn-gradient">Napisz do mnie</Link>
            <Link href="/uslugi" className="btn-outline">Zobacz usługi</Link>
          </div>
        </div>
      </section>
    </>
  );
}
