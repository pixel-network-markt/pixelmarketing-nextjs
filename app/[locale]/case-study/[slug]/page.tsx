import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ContactForm from '@/components/ui/ContactForm';

/* ------------------------------------------------------------------ */
/*  Static case study data                                             */
/* ------------------------------------------------------------------ */
const caseStudies: Record<string, {
  title: string;
  category: string;
  description: string;
  image: string;
  details: string;
  extras?: string;
  tags: string[];
  url?: string;
}> = {
  'w-home': {
    title: 'W-Home — montaż okien, dachy płaskie',
    category: 'Strony WWW',
    description: 'Strona wizytówka dla firmy budowlanej W-Home z Wrocławia. Okna, bramy, drzwi, dachy płaskie — nowoczesny design z formularzem wyceny.',
    image: '/images/case-study-whome.png',
    details: 'Zaprojektowaliśmy i wdrożyliśmy nowoczesną stronę wizytówkę na WordPress dla firmy budowlanej W-Home z Wrocławia. Strona prezentuje pełną ofertę: montaż okien, bram garażowych, drzwi oraz dachy płaskie. Kluczowy element to formularz wyceny zoptymalizowany pod konwersję.',
    tags: ['WordPress', 'Responsywna', 'SEO'],
    url: 'https://whome.pl',
  },
  'jubiler-asem': {
    title: 'Jubiler Asem — sklep jubilerski',
    category: 'E-commerce',
    description: 'Sklep internetowy dla jubilera z pełną ofertą biżuterii: złoto, srebro, bransoletki, pierścionki. Integracja płatności i katalog produktów.',
    image: '/images/case-study-jubilerasem.png',
    details: 'Kompleksowy sklep internetowy na WooCommerce z pełnym katalogiem biżuterii. Integracja z systemem płatności online, zarządzanie wariantami produktów (rozmiary, materiały), automatyczne faktury i powiadomienia mailowe.',
    tags: ['WooCommerce', 'WordPress', 'SEO'],
    url: 'https://jubilerasem.pl',
  },
  'wolmik': {
    title: 'Wolmik.pl — lider usług budowlanych',
    category: 'Strony WWW',
    description: 'Kompleksowy serwis łączący wynajem sprzętu, usługi brukarskie i inwestycje deweloperskie. Modułowa struktura z dedykowanymi formularzami kontaktowymi per sekcja.',
    image: '/images/case-study-wolmik.pl.png',
    details: 'Modułowa strona internetowa prezentująca trzy główne linie biznesowe firmy Wolmik: wynajem sprzętu budowlanego, usługi brukarskie oraz inwestycje deweloperskie. Każda sekcja posiada dedykowany formularz kontaktowy dla lepszej kwalifikacji leadów.',
    tags: ['WordPress', 'Elementor', 'Formularze'],
    url: 'https://wolmik.pl',
  },
  'greenstones': {
    title: 'Greenstones.pl — kamień dekoracyjny i ogrody',
    category: 'Strony WWW / SEO',
    description: 'Katalog produktów z przejrzystą kategoryzacją (grysy, otoczaki, łupki) i formularzami wyceny. Optymalizacja pod lokalne SEO — Święte k. Środy Śląskiej.',
    image: '/images/case-study-greenstones.pl.png',
    details: 'Strona katalogowa z przejrzystą prezentacją produktów kamiennych: grysy, otoczaki, łupki, kora kamienna. Zoptymalizowana pod lokalne SEO dla Święte k. Środy Śląskiej. Formularz wyceny pozwala klientom szybko zapytać o ceny i dostępność.',
    tags: ['WordPress', 'Elementor', 'Lokalne SEO'],
    url: 'https://greenstones.pl',
  },
  'filipsc': {
    title: 'Filipsc.pl — 25 lat w transporcie kruszyw',
    category: 'Strony WWW / SEO',
    description: 'Odświeżenie wizerunku lidera transportu kruszyw we Wrocławiu. Social proof, czytelna prezentacja frakcji i formularz szybkiego kontaktu zoptymalizowany pod mobile.',
    image: '/images/case-study-filipsc.pl.png',
    details: 'Redesign strony internetowej dla firmy z 25-letnim doświadczeniem w transporcie kruszyw we Wrocławiu. Kluczowe elementy: czytelna prezentacja frakcji kruszyw, elementy social proof (lata doświadczenia, realizacje) oraz formularz kontaktowy zoptymalizowany pod urządzenia mobilne.',
    tags: ['WordPress', 'Elementor', 'Mobile-first'],
    url: 'https://filipsc.pl',
  },
};

/* ------------------------------------------------------------------ */
/*  generateStaticParams                                               */
/* ------------------------------------------------------------------ */
export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

/* ------------------------------------------------------------------ */
/*  generateMetadata                                                   */
/* ------------------------------------------------------------------ */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies[slug];
  if (!cs) return { title: 'Nie znaleziono | Pixel Marketing' };
  return {
    title: `${cs.title} | Pixel Marketing`,
    description: cs.description,
  };
}

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */
export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = caseStudies[slug];
  if (!cs) notFound();

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/case-study" className="inline-flex items-center gap-2 text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3 hover:underline">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Wszystkie realizacje
          </Link>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold mb-4">{cs.title}</h1>
          <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider">{cs.category}</p>
        </div>
      </section>

      {/* ===== SCREENSHOT ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <img src={cs.image} alt={cs.title} className="rounded-2xl shadow-xl border border-gray-100 w-full" />
        </div>
      </section>

      {/* ===== DETAILS ===== */}
      <section className="py-24 bg-brand-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-heading font-bold mb-6">O projekcie</h2>
          <p className="text-brand-gray leading-relaxed mb-6">{cs.details}</p>
          {cs.extras && <p className="text-brand-gray leading-relaxed mb-6">{cs.extras}</p>}

          <div className="flex flex-wrap gap-2 mb-8">
            {cs.tags.map((tag) => (
              <span key={tag} className="text-xs bg-white text-brand-gray px-3 py-1.5 rounded-full border border-gray-100">{tag}</span>
            ))}
          </div>

          {cs.url && (
            <a href={cs.url} target="_blank" rel="noopener noreferrer" className="btn-gradient inline-flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              Zobacz stronę
            </a>
          )}
        </div>
      </section>

      {/* ===== CONTACT FORM ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-heading font-bold mb-2">Chcesz podobny efekt?</h2>
            <p className="text-brand-gray">Napisz do mnie — odpowiem w ciągu 24h z bezpłatną wyceną.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
