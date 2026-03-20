import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ui/ContactForm';

export const metadata: Metadata = {
  title: 'Strony internetowe | Pixel Marketing',
  description: 'Nowoczesne strony firmowe, landing page i wizytówki internetowe — szybkie, responsywne i zoptymalizowane pod SEO.',
};

const features = [
  { icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z', title: 'Responsywny design', desc: 'Mobile-first — idealnie na każdym urządzeniu.' },
  { icon: 'M13 10V3L4 14h7v7l9-11h-7z', title: 'Szybkie ładowanie', desc: 'Zoptymalizowane Core Web Vitals i PageSpeed.' },
  { icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z', title: 'Panel administracyjny', desc: 'WordPress lub custom CMS — sam edytujesz treści.' },
  { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', title: 'SSL i hosting', desc: 'Certyfikat SSL i hosting w cenie realizacji.' },
];

export default function StronyInternetowePage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/uslugi" className="inline-flex items-center gap-2 text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3 hover:underline">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Wszystkie usługi
          </Link>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold mb-6">
            Strony <span className="gradient-text">internetowe</span>
          </h1>
          <p className="text-xl text-brand-gray max-w-2xl mx-auto">
            Nowoczesne strony firmowe, landing page i wizytówki internetowe — szybkie, responsywne i zoptymalizowane pod SEO.
          </p>
        </div>
      </section>

      {/* ===== DETAILS ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">Twoja strona — Twoja wizytówka w sieci</h2>
              <p className="text-brand-gray leading-relaxed mb-6">
                Tworzę nowoczesne strony firmowe, landing page i wizytówki internetowe. Każda strona jest responsywna, szybka i zoptymalizowana pod SEO. Projektuję z myślą o konwersji — żeby odwiedzający stawali się klientami.
              </p>
              <p className="text-brand-gray leading-relaxed mb-6">
                Pracuję na WordPress, custom solutions oraz nowoczesnych frameworkach. Dostajesz stronę, która nie tylko pięknie wygląda, ale też skutecznie sprzedaje Twoje usługi.
              </p>
            </div>
            <div className="hidden lg:block">
              <img src="/images/uslugi/strony-internetowe.jpg" alt="Strony internetowe — Pixel Marketing" className="rounded-2xl shadow-lg w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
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

      {/* ===== CONTACT FORM ===== */}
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
