import type { Metadata } from 'next';
import Link from 'next/link';
import CalModal from '@/components/ui/CalModal';

export const metadata: Metadata = {
  title: 'Dziękujemy | Pixel Marketing',
  robots: { index: false, follow: false },
};

export default function DziekujemyPage() {
  return (
    <>
      {/* GTM conversion event */}
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  'event': 'form_submission',
  'form_type': 'kontakt',
  'page_path': '/dziekujemy'
});`,
        }}
      />

      {/* ===== THANK YOU PAGE ===== */}
      <section className="py-24 bg-brand-light">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          {/* Success icon */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-cyan to-brand-purple flex items-center justify-center mx-auto mb-8 animate-fade-in">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold mb-4 animate-fade-in">
            Dziękuję za <span className="gradient-text">wiadomość</span>!
          </h1>

          <p className="text-xl text-brand-gray mb-4 animate-fade-in-delay">
            Twoja wiadomość została wysłana pomyślnie.
          </p>

          <p className="text-brand-gray mb-10 animate-fade-in-delay">
            Odpowiem w ciągu <strong className="text-brand-dark">24 godzin</strong> z bezpłatną wyceną lub odpowiedzią na Twoje pytanie. Jeśli sprawa pilna — zadzwoń.
          </p>

          <div className="flex flex-wrap justify-center gap-4 animate-fade-in-delay-2">
            <Link href="/" className="btn-gradient">Wróć na stronę główną</Link>
            <a href="tel:+48537163074" className="btn-outline">Zadzwoń: +48 537 163 074</a>
          </div>

          {/* Trust signals */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fade-in-delay-2">
            {[
              { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Odpowiedź w 24h', desc: 'Każdą wiadomość czytam osobiście' },
              { icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Bezpłatna wycena', desc: 'Bez zobowiązań i ukrytych kosztów' },
              { icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z', title: 'Kontakt telefoniczny', desc: 'Odbiorę lub oddzwonię tego samego dnia' },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-5 h-5 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} /></svg>
                </div>
                <p className="text-sm font-semibold text-brand-dark">{item.title}</p>
                <p className="text-xs text-brand-gray mt-1">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ===== UMOW KONSULTACJE ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3">Nie chcesz czekać?</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
            Umów <span className="gradient-text">bezpłatną konsultację</span>
          </h2>
          <p className="text-brand-gray max-w-xl mx-auto mb-8">
            Wybierz wygodny termin — porozmawiamy o Twoim projekcie na spotkaniu 1:1.
          </p>
          <CalModal className="btn-gradient inline-flex items-center gap-2">
            <span className="btn-gradient inline-flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              Wybierz termin
            </span>
          </CalModal>
        </div>
      </section>
    </>
  );
}
