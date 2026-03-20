'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

interface CaseCard {
  slug: string;
  title: string;
  description: string;
  image: string;
  categories: string[];
  category: string;
  tech: string[];
}

export default function CaseStudyFilters({ cases }: { cases: CaseCard[] }) {
  const t = useTranslations('case_study');
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { key: 'all', label: t('filter_all') },
    { key: 'websites', label: t('filter_websites') },
    { key: 'ecommerce', label: t('filter_ecommerce') },
    { key: 'seo', label: t('filter_seo') },
    { key: 'automation', label: t('filter_automation') },
  ];

  const filtered = activeFilter === 'all'
    ? cases
    : cases.filter((c) => c.categories.includes(activeFilter));

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {filters.map((f) => (
          <button
            key={f.key}
            className={`case-filter ${activeFilter === f.key ? 'active' : ''}`}
            onClick={() => setActiveFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <svg className="w-16 h-16 text-brand-gray/30 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
          <p className="text-brand-gray">{t('no_projects')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((c) => (
            <article key={c.slug} className="case-card group">
              <Link href={`/case-study/${c.slug}`} className="block aspect-video rounded-t-2xl bg-white overflow-hidden relative">
                <img src={c.image} alt={c.title} className="case-card-screenshot" />
                <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/60 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="text-white font-semibold text-sm bg-brand-cyan/90 px-4 py-2 rounded-full">{t('view_project')}</span>
                </div>
              </Link>
              <div className="p-6 bg-white rounded-b-2xl border border-t-0 border-gray-100">
                <span className="text-xs font-semibold text-brand-cyan uppercase tracking-wider">{c.category}</span>
                <h3 className="font-heading font-bold text-lg mt-2 mb-2 group-hover:text-brand-cyan transition-colors">{c.title}</h3>
                <p className="text-brand-gray text-sm leading-relaxed">{c.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {c.tech.map((tag) => (
                    <span key={tag} className="text-xs bg-brand-light text-brand-gray px-2.5 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
