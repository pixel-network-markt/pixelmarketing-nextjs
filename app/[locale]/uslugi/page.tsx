import type { Metadata } from 'next';
import Link from 'next/link';
import CalModal from '@/components/ui/CalModal';

export const metadata: Metadata = {
  title: 'Usługi | Pixel Marketing',
  description: 'Kompleksowe usługi cyfrowe — strony internetowe, sklepy e-commerce, SEO, kampanie reklamowe, automatyzacje i agenci AI.',
};

const services = [
  { href: '/uslugi/strony-internetowe', icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', color: 'text-brand-cyan', title: 'Strony internetowe', desc: 'Nowoczesne strony firmowe, landing page i wizytówki. Responsywne, szybkie i zoptymalizowane pod SEO.' },
  { href: '/uslugi/sklepy-ecommerce', icon: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z', color: 'text-brand-purple', title: 'Sklepy e-commerce', desc: 'Sklepy na WooCommerce i Shopify z płatnościami, kurierami i zarządzaniem produktami.' },
  { href: '/uslugi/pozycjonowanie-seo', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z', color: 'text-brand-cyan', title: 'Pozycjonowanie SEO', desc: 'Lokalne SEO i Google My Business — bądź widoczny dla klientów w Twoim mieście.' },
  { href: '/uslugi/kampanie-reklamowe', icon: 'M11 3.055A9.001 9.001 0 1020.945 13H11V3.055zM20.488 9H15V3.512A9.025 9.025 0 0120.488 9z', color: 'text-brand-purple', title: 'Kampanie reklamowe', desc: 'Google Ads, Meta Ads, TikTok — precyzyjne kampanie z optymalizacją budżetu.' },
  { href: '/uslugi/automatyzacje', icon: 'M13 10V3L4 14h7v7l9-11h-7z', color: 'text-brand-cyan', title: 'Automatyzacje', desc: 'n8n, Make, Zapier — automatyzacja procesów, CRM, maili i raportowania.' },
  { href: '/uslugi/agenci-ai', icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z', color: 'text-brand-purple', title: 'Agenci AI', desc: 'Chatboty, asystenci głosowi i automatyzacja CRM z AI — pracują 24/7.' },
];

export default function UslugiPage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3">Oferta</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold mb-6">
            W czym Ci <span className="gradient-text">pomogę</span>
          </h1>
          <p className="text-xl text-brand-gray max-w-2xl mx-auto">
            Kompleksowe usługi cyfrowe — od strony internetowej, przez marketing, po automatyzacje i AI.
          </p>
        </div>
      </section>

      {/* ===== SERVICE CARDS GRID ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((svc) => (
              <Link key={svc.href} href={svc.href} className="service-card group block">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center mb-6">
                  <svg className={`w-7 h-7 ${svc.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={svc.icon} /></svg>
                </div>
                <h2 className="text-2xl font-heading font-bold mb-3 group-hover:text-brand-cyan transition-colors">{svc.title}</h2>
                <p className="text-brand-gray text-sm leading-relaxed mb-6">{svc.desc}</p>
                <div className="flex items-center justify-end">
                  <span className="text-brand-cyan text-sm font-medium group-hover:underline">Szczegóły →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-6">
            Nie wiesz, czego <span className="gradient-text">potrzebujesz</span>?
          </h2>
          <p className="text-xl text-brand-gray mb-10 max-w-2xl mx-auto">
            Nic straconego — umów się na bezpłatną konsultację. Przeanalizuję Twój biznes i zaproponuję rozwiązanie szyte na miarę.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/kontakt" className="btn-gradient">Napisz do mnie</Link>
            <CalModal label="Umów rozmowę" className="btn-outline" />
          </div>
        </div>
      </section>
    </>
  );
}
