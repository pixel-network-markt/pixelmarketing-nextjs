import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ui/ContactForm';

export const metadata: Metadata = {
  title: 'Automatyzacje biznesowe | Pixel Marketing',
  description: 'n8n, Make, Zapier — automatyzuję procesy, żeby Twój zespół mógł skupić się na tym, co ważne.',
};

const features = [
  { icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z', title: 'Workflow n8n / Make', desc: 'Custom workflow dopasowany do Twojego procesu.' },
  { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', title: 'Integracje CRM', desc: 'HubSpot, Pipedrive — leady trafiają automatycznie.' },
  { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', title: 'Automatyczne maile', desc: 'Powiadomienia, follow-upy, newslettery.' },
  { icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', title: 'Dashboardy', desc: 'Raporty i metryki w jednym miejscu.' },
];

export default function AutomatyzacjePage() {
  return (
    <>
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/uslugi" className="inline-flex items-center gap-2 text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3 hover:underline">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Wszystkie usługi
          </Link>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold mb-6">
            <span className="gradient-text">Automatyzacje</span> biznesowe
          </h1>
          <p className="text-xl text-brand-gray max-w-2xl mx-auto">
            n8n, Make, Zapier — automatyzuję procesy, żeby Twój zespół mógł skupić się na tym, co ważne.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">Oszczędzaj czas i pieniądze</h2>
              <p className="text-brand-gray leading-relaxed mb-6">
                Automatyzuję powtarzalne procesy w Twojej firmie za pomocą n8n, Make i Zapier. Od automatycznych maili, przez CRM, po integracje systemów — oszczędzaj czas i eliminuj błędy ludzkie.
              </p>
              <p className="text-brand-gray leading-relaxed mb-6">
                Każdy workflow projektuję od zera pod Twoje potrzeby. Dostajesz dokumentację i szkolenie — wiesz dokładnie, jak to działa.
              </p>
            </div>
            <div className="hidden lg:block">
              <img src="/images/uslugi/automatyzacje.jpg" alt="Automatyzacje biznesowe — Pixel Marketing" className="rounded-2xl shadow-lg w-full" />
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
