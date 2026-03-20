import type { Metadata } from 'next';
import ContactForm from '@/components/ui/ContactForm';

export const metadata: Metadata = {
  title: 'Kontakt | Pixel Marketing',
  description: 'Napisz, zadzwoń lub umów się na bezpłatną konsultację. Odpowiadam w ciągu 24 godzin.',
};

export default function KontaktPage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="py-12 sm:py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3">Kontakt</p>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold mb-4 sm:mb-6">
            Porozmawiajmy o <span className="gradient-text">Twoim projekcie</span>
          </h1>
          <p className="text-lg sm:text-xl text-brand-gray max-w-2xl mx-auto">
            Napisz, zadzwoń lub umów się na bezpłatną konsultację. Odpowiadam w ciągu 24 godzin.
          </p>
        </div>
      </section>

      {/* ===== KONTAKT ===== */}
      <section className="py-12 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-16 items-start">

            {/* Form */}
            <ContactForm variant="full" />

            {/* Right side — contact info + trust signals */}
            <div className="flex flex-col justify-center gap-8 lg:pt-8">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">E-mail</p>
                    <a href="mailto:biuro@pixelmarketing.pl" className="text-sm text-brand-cyan hover:underline">biuro@pixelmarketing.pl</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Telefon</p>
                    <a href="tel:+48537163074" className="text-sm text-brand-cyan hover:underline">+48 537 163 074</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Adres</p>
                    <p className="text-sm text-brand-gray">ul. Mickiewicza 1a/10<br />55-300 Środa Śląska</p>
                  </div>
                </div>
              </div>

              {/* Company info card */}
              <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <h4 className="font-heading font-semibold mb-3">Dane firmy</h4>
                <ul className="text-sm text-brand-gray space-y-1">
                  <li><strong className="text-brand-dark">Pixel Marketing</strong> — Paweł Worwa</li>
                  <li>NIP: 9131612760</li>
                  <li>ul. Mickiewicza 1a/10, 55-300 Środa Śląska</li>
                </ul>
              </div>

              {/* Personal card */}
              <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-cyan to-brand-purple flex items-center justify-center text-white font-bold text-sm">PW</div>
                  <div>
                    <p className="font-semibold text-sm text-brand-dark">Paweł Worwa</p>
                    <p className="text-xs text-brand-gray">Pixel Marketing</p>
                  </div>
                </div>
                <p className="text-sm text-brand-gray italic">
                  &quot;Odpowiadam na każdą wiadomość osobiście. Jeśli sprawa pilna — zadzwoń, odbiorę lub oddzwonię tego samego dnia.&quot;
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
