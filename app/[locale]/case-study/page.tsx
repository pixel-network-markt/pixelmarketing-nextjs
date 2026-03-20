import type { Metadata } from 'next';
import Link from 'next/link';
import CaseStudyFilters from '@/components/ui/CaseStudyFilters';
import { getCaseStudies, strapiMediaUrl, mapCategoryToFilter, mapCategoryToLabel } from '@/lib/strapi';

export const metadata: Metadata = {
  title: 'Case Study | Pixel Marketing',
  description: 'Zobacz projekty, które zrealizowaliśmy. Każda realizacja to konkretny efekt — od pomysłu do wdrożenia.',
};

export const revalidate = 3600;

// Fallback — dane statyczne gdy Strapi nie jest dostępny
const staticCases = [
  {
    slug: 'w-home',
    title: 'W-Home — montaż okien, dachy płaskie',
    description: 'Strona wizytówka dla firmy budowlanej W-Home z Wrocławia. Okna, bramy, drzwi, dachy płaskie — nowoczesny design z formularzem wyceny.',
    image: '/images/case-study-whome.png',
    categories: ['websites'],
    category: 'Strony WWW',
    tech: ['WordPress', 'Responsywna', 'SEO'],
  },
  {
    slug: 'jubiler-asem',
    title: 'Jubiler Asem — sklep jubilerski',
    description: 'Sklep internetowy dla jubilera z pełną ofertą biżuterii: złoto, srebro, bransoletki, pierścionki. Integracja płatności i katalog produktów.',
    image: '/images/case-study-jubilerasem.png',
    categories: ['ecommerce'],
    category: 'E-commerce',
    tech: ['WooCommerce', 'WordPress', 'SEO'],
  },
  {
    slug: 'agent-ai-centrum',
    title: 'Agent AI — Centrum Dowodzenia',
    description: 'Centralny agent z bazą RAG (Supabase + Qdrant + Cohere Reranker) dyrygujący sub-agentami: pocztowy, kalendarz, grafik, handlowiec. Monitoring Google Drive, przetwarzanie PDF/DOCX/CSV/XLSX.',
    image: '/images/case-study-agent-centrum.png',
    categories: ['automation'],
    category: 'Automatyzacje / AI',
    tech: ['n8n', 'RAG', 'Supabase', 'Qdrant', 'OpenAI', 'Multi-agent'],
  },
  {
    slug: 'wolmik',
    title: 'Wolmik.pl — lider usług budowlanych',
    description: 'Kompleksowy serwis łączący wynajem sprzętu, usługi brukarskie i inwestycje deweloperskie. Modułowa struktura z dedykowanymi formularzami kontaktowymi per sekcja.',
    image: '/images/case-study-wolmik.pl.png',
    categories: ['websites'],
    category: 'Strony WWW',
    tech: ['WordPress', 'Elementor', 'Formularze'],
  },
  {
    slug: 'greenstones',
    title: 'Greenstones.pl — kamień dekoracyjny i ogrody',
    description: 'Katalog produktów z przejrzystą kategoryzacją (grysy, otoczaki, łupki) i formularzami wyceny. Optymalizacja pod lokalne SEO — Święte k. Środy Śląskiej.',
    image: '/images/case-study-greenstones.pl.png',
    categories: ['websites', 'seo'],
    category: 'Strony WWW / SEO',
    tech: ['WordPress', 'Elementor', 'Lokalne SEO'],
  },
  {
    slug: 'filipsc',
    title: 'Filipsc.pl — 25 lat w transporcie kruszyw',
    description: 'Odświeżenie wizerunku lidera transportu kruszyw we Wrocławiu. Social proof, czytelna prezentacja frakcji i formularz szybkiego kontaktu zoptymalizowany pod mobile.',
    image: '/images/case-study-filipsc.pl.png',
    categories: ['websites', 'seo'],
    category: 'Strony WWW / SEO',
    tech: ['WordPress', 'Elementor', 'Mobile-first'],
  },
];

export default async function CaseStudyPage() {
  // Próbuj pobrać z CMS, fallback na dane statyczne
  const res = await getCaseStudies();
  const strapiData = res?.data;

  const cases = strapiData && strapiData.length > 0
    ? strapiData.map((cs) => ({
        slug: cs.slug,
        title: cs.title,
        description: cs.problem_text || cs.solution_text || '',
        image: cs.screenshot?.url ? strapiMediaUrl(cs.screenshot.url) : '/images/placeholder-case.png',
        categories: mapCategoryToFilter(cs.category),
        category: mapCategoryToLabel(cs.category),
        tech: Array.isArray(cs.technologies) ? cs.technologies : [],
      }))
    : staticCases;

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3">Nasze realizacje</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold mb-6">
            Case <span className="gradient-text">Study</span>
          </h1>
          <p className="text-xl text-brand-gray max-w-2xl mx-auto">
            Zobacz projekty, które zrealizowaliśmy. Każda realizacja to konkretny efekt — od pomysłu do wdrożenia.
          </p>
        </div>
      </section>

      {/* ===== PROJECTS GRID ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CaseStudyFilters cases={cases} />
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 bg-gradient-to-br from-[#0e0e12] to-[#1a1a2e] relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[400px] h-[400px] rounded-full bg-brand-cyan/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-brand-purple/5 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white mb-4">
            Chcesz podobny <span className="gradient-text">efekt</span>?
          </h2>
          <p className="text-gray-400 mb-10 max-w-lg mx-auto">
            Porozmawiajmy o Twoim projekcie. Darmowa konsultacja i wycena w 24h.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/kontakt" className="btn-gradient">Napisz do mnie</Link>
            <Link href="/uslugi" className="btn-outline !border-white/30 !text-white hover:!border-brand-cyan">Zobacz usługi</Link>
          </div>
        </div>
      </section>
    </>
  );
}
