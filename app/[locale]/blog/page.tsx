import type { Metadata } from 'next';
import Link from 'next/link';
import { getBlogPosts, strapiMediaUrl } from '@/lib/strapi';

export const metadata: Metadata = {
  title: 'Blog | Pixel Marketing',
  description: 'Artykuły o stronach internetowych, SEO, automatyzacjach i marketingu dla firm — praktyczna wiedza od Pixel Marketing.',
};

const categoryLabels: Record<string, string> = {
  'strony-www': 'Strony WWW',
  seo: 'SEO',
  marketing: 'Marketing',
  automatyzacje: 'Automatyzacje',
  ai: 'AI',
  'e-commerce': 'E-commerce',
  poradnik: 'Poradnik',
};

export default async function BlogPage() {
  const res = await getBlogPosts();
  const posts = res?.data ?? [];

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3">Blog</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold mb-6">
            Wiedza <span className="gradient-text">praktyczna</span>
          </h1>
          <p className="text-xl text-brand-gray max-w-2xl mx-auto">
            Artykuły o stronach internetowych, SEO, automatyzacjach i marketingu — konkretna wiedza, bez lania wody.
          </p>
        </div>
      </section>

      {/* ===== POSTS GRID ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <div className="text-center py-16">
              <svg className="w-16 h-16 text-brand-gray/30 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
              <p className="text-brand-gray text-lg mb-2">Wkrótce pojawią się nowe artykuły.</p>
              <p className="text-brand-gray text-sm">Pracujemy nad wartościowymi treściami dla Ciebie.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => {
                const coverUrl = post.cover?.url ? strapiMediaUrl(post.cover.url) : null;
                const coverAlt = post.cover?.alternativeText || post.title;
                const categoryName = post.category ? categoryLabels[post.category] : null;

                return (
                  <Link key={post.id} href={`/blog/${post.slug}`} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
                    {coverUrl && (
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={coverUrl}
                          alt={coverAlt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      {categoryName && (
                        <span className="text-xs font-semibold text-brand-cyan uppercase tracking-wider">{categoryName}</span>
                      )}
                      <h2 className="font-heading font-bold text-lg mt-2 mb-2 group-hover:text-brand-cyan transition-colors">{post.title}</h2>
                      <p className="text-brand-gray text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
                      <div className="flex items-center justify-between mt-4">
                        <time className="text-xs text-brand-gray" dateTime={post.publishedAt}>
                          {new Date(post.publishedAt).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </time>
                        <span className="text-sm font-semibold text-brand-cyan">Czytaj dalej &rarr;</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
