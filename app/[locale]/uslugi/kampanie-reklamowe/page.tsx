import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ui/ContactForm';

export const metadata: Metadata = {
  title: 'Kampanie reklamowe | Pixel Marketing',
  description: 'Google Ads, Meta Ads, TikTok — precyzyjne kampanie, które przynoszą klientów i sprzedaż.',
};

const features = [
  { icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z', title: 'Google Ads', desc: 'Search, Display, Shopping — pełna obsługa.' },
  { icon: 'M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z', title: 'Meta Ads', desc: 'Facebook + Instagram — dotrzyj do klientów.' },
  { icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z', title: 'TikTok Ads', desc: 'Kreacje video, które angażują i sprzedają.' },
  { icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', title: 'Remarketing', desc: 'Odzyskuj klientów i optymalizuj konwersję.' },
];

export default function KampanieReklamowePage() {
  return (
    <>
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/uslugi" className="inline-flex items-center gap-2 text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3 hover:underline">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Wszystkie usługi
          </Link>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold mb-6">Kampanie <span className="gradient-text">reklamowe</span></h1>
          <p className="text-xl text-brand-gray max-w-2xl mx-auto">Google Ads, Meta Ads, TikTok — precyzyjne kampanie, które przynoszą klientów i sprzedaż.</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="hidden lg:block">
              <img src="/images/uslugi/kampanie-reklamowe.jpg" alt="Kampanie reklamowe — Pixel Marketing" className="rounded-2xl shadow-lg w-full" />
            </div>
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">Reklamy, które przynoszą wyniki</h2>
              <p className="text-brand-gray leading-relaxed mb-6">Prowadzę kampanie reklamowe w Google Ads, Facebook, Instagram i TikTok. Precyzyjne targetowanie, optymalizacja budżetu i regularna analiza wyników — żeby każda złotówka pracowała na Twój sukces.</p>
              <p className="text-brand-gray leading-relaxed mb-6">Od strategii po egzekucję — zajmuję się wszystkim. Ty skupiasz się na biznesie, ja na generowaniu leadów.</p>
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
                <svg className="w-8 h-8 text-brand-purple mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feat.icon} /></svg>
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
