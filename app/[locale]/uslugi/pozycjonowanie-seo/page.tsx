import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ui/ContactForm';

export const metadata: Metadata = {
  title: 'Pozycjonowanie SEO | Pixel Marketing',
  description: 'Lokalne SEO i optymalizacja Google My Business — żeby klienci z Twojego miasta znajdowali właśnie Ciebie.',
};

const features = [
  { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z', title: 'Google My Business', desc: 'Pełna optymalizacja profilu — zdjęcia, kategorie, opisy.' },
  { icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z', title: 'Strategia opinii', desc: 'System pozyskiwania recenzji od zadowolonych klientów.' },
  { icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Lokalne SEO', desc: 'Cytowania NAP, katalogi branżowe, linki lokalne.' },
  { icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', title: 'Raporty miesięczne', desc: 'Przejrzyste raporty z wynikami i rekomendacjami.' },
];

export default function PozycjonowanieSeoPage() {
  return (
    <>
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/uslugi" className="inline-flex items-center gap-2 text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3 hover:underline">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Wszystkie usługi
          </Link>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold mb-6">Pozycjonowanie <span className="gradient-text">SEO</span></h1>
          <p className="text-xl text-brand-gray max-w-2xl mx-auto">Lokalne SEO i optymalizacja Google My Business — żeby klienci z Twojego miasta znajdowali właśnie Ciebie.</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">Bądź widoczny w Google</h2>
              <p className="text-brand-gray leading-relaxed mb-6">Pomagam firmom lokalnym zdobywać klientów z Google. Optymalizuję profil Google My Business, zbieram opinie, buduję lokalne SEO — żeby Twoja firma była widoczna dla klientów w Twoim mieście.</p>
              <p className="text-brand-gray leading-relaxed mb-6">Regularne raporty i analityka — widzisz dokładnie, co działa i jakie efekty przynosi współpraca.</p>
            </div>
            <div className="hidden lg:block">
              <img src="/images/uslugi/pozycjonowanie-seo.jpg" alt="Pozycjonowanie SEO — Pixel Marketing" className="rounded-2xl shadow-lg w-full" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Co dostajesz</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feat, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-100">
                <svg className="w-8 h-8 text-brand-cyan mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feat.icon} /></svg>
                <h3 className="font-heading font-semibold mb-2">{feat.title}</h3>
                <p className="text-brand-gray text-sm">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-heading font-bold mb-2">Zainteresowany?</h2>
            <p className="text-brand-gray">Napisz do mnie — odpowiem w ciągu 24h.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
