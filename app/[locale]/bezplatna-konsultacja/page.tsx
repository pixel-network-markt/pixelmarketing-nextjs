import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Bezpłatna konsultacja marketingowa dla firm budowlanych | Pixel Marketing',
  description: 'Umów się na bezpłatną 30-minutową konsultację marketingową. Porozmawiajmy o tym, jak dowieść lepsze zlecenia — bez przepalania budżetu.',
  robots: { index: false, follow: false },
};

const benefits = [
  {
    icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
    title: 'Przegląd marketingu',
    desc: 'Szybko oceniamy co u Ciebie działa, gdzie wyciekają pieniądze i co możesz naprawić od ręki. Źródła leadów, oferty, strona, obsługa zapytań.',
  },
  {
    icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
    title: 'Mapujemy plan działania',
    desc: 'Wstępny plan działania na cześć online z podziałem na krótki i dłuższy termin. Mówię Ci, co robić najpierw, żeby zobaczyć efekty najszybciej.',
  },
  {
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'Realna wycena',
    desc: 'Dostaniesz przejrzystą wycenę bez hidden kosztów. Mówię wprost, ile to kosztuje i co za to otrzymujesz. Decyzja należy do Ciebie.',
  },
];

const forWhom = [
  'Chcesz stabilnego dopływu zapytań i masz moce przerobowe na nowe realizacje',
  'Prowadzisz firmę budowlaną, remontową lub z branży usług domowych',
  'Szukasz kogoś, kto rozumie specyfikę Twojej branży — nie kolejnej agencji „od wszystkiego"',
  'Jesteś gotowy zainwestować w marketing, ale chcesz mieć pewność, że to ma sens',
];

const notForWhom = [
  'Szukasz „tanich leadów na wzorze" i nie chcesz zmieniać nic w procesie obsługi',
  'Oczekujesz gwarancji 100 klientów miesięcznie za 500 zł',
  'Nie masz czasu na wdrożenie zmian i szukasz magicznego rozwiązania',
  'Twoja firma nie jest z branży budowlanej, remontowej lub usług domowych',
];

export default function BezplatnaKonsultacjaPage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="pt-16 pb-12 bg-[#0a0a10]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold leading-tight mb-6 text-white">
            Porozmawiajmy o tym, jak dowieść lepsze zlecenia — <span className="gradient-text">bez przepalania budżetu</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-4">
            Masz firmę budowlaną i chcesz stabilny przepływ zleceń, ale boisz się, że agencja &ldquo;przepali Ci kasę&rdquo;? Nie musisz wydawać tysięcy, żeby mieć stałe zapytania.
          </p>
          <p className="text-gray-300 text-base max-w-2xl mx-auto mb-2">
            Oferuję <strong className="text-white">nieobowiązującą 30-minutową rozmowę online</strong>. Bez kontraktu, składania oferty od razu czy naciągania. Zero presji — tylko rozmowa i konkretne wskazówki.
          </p>
        </div>
      </section>

      {/* ===== VIDEO ===== */}
      <section className="pb-16 bg-[#0a0a10]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-brand-cyan/5">
            {/* @ts-expect-error -- wistia-player is a custom web component */}
            <wistia-player media-id="g541l2a00s" aspect="1.7777777777777777" />
          </div>
          <div className="text-center mt-8">
            <a href="#kalendarz" className="btn-gradient !px-6 !py-3 text-sm inline-block">
              Umów bezpłatną konsultację
            </a>
            <p className="text-gray-500 text-xs mt-3">Bez zobowiązań. Rozmowa trwa ok. 30 minut.</p>
          </div>
        </div>
      </section>

      {/* ===== CO ZYSKASZ ===== */}
      <section className="py-20 bg-[#0e0e14]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white">Co zyskasz podczas <span className="gradient-text">30-minutowej rozmowy</span>?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((b, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] transition-all hover:border-brand-cyan/30">
                <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={b.icon} /></svg>
                </div>
                <h3 className="font-heading font-bold text-lg mb-2 text-white">{b.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DLA KOGO / NIE DLA KOGO ===== */}
      <section className="py-20 bg-[#0a0a10]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* DLA KOGO */}
            <div className="p-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.03]">
              <h3 className="text-xl font-heading font-bold mb-6 flex items-center gap-3 text-white">
                <span className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </span>
                Ta rozmowa ma sens, jeśli:
              </h3>
              <ul className="space-y-4">
                {forWhom.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    <span className="text-gray-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* NIE DLA KOGO */}
            <div className="p-8 rounded-2xl border border-red-500/20 bg-red-500/[0.03]">
              <h3 className="text-xl font-heading font-bold mb-6 flex items-center gap-3 text-white">
                <span className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </span>
                Nie ma sensu, jeśli:
              </h3>
              <ul className="space-y-4">
                {notForWhom.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    <span className="text-gray-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== KALENDARZ INLINE ===== */}
      <section id="kalendarz" className="py-20 bg-gradient-to-br from-[#0e0e12] to-[#1a1a2e] relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[400px] h-[400px] rounded-full bg-brand-cyan/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-brand-purple/5 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-sm text-gray-500 mb-4 font-medium">Bez haczyków. Bez zobowiązań.</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold mb-4 text-white">
              Zarezerwuj <span className="gradient-text">bezpłatną rozmowę</span>
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto">
              Wybierz termin, który Ci pasuje. Dostaniesz potwierdzenie na maila z linkiem do spotkania.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-white" style={{ minHeight: 500 }}>
            <div style={{ width: '100%', height: '100%', overflow: 'scroll' }} id="my-cal-inline-spotkanie-1-1" />
          </div>
        </div>
      </section>

      {/* ===== Wistia player scripts ===== */}
      <Script src="https://fast.wistia.com/player.js" strategy="lazyOnload" />
      <Script src="https://fast.wistia.com/embed/g541l2a00s.js" strategy="lazyOnload" />

      {/* ===== Cal.com embed script ===== */}
      <Script id="cal-embed" strategy="afterInteractive">{`
        (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
        Cal("init", "spotkanie-1-1", {origin:"https://app.cal.com"});
        Cal.ns["spotkanie-1-1"]("inline", {
          elementOrSelector:"#my-cal-inline-spotkanie-1-1",
          config: {"layout":"month_view","useSlotsViewOnSmallScreen":"true","theme":"light"},
          calLink: "pawel-pixelmarketing/spotkanie-1-1",
        });
        Cal.ns["spotkanie-1-1"]("ui", {"theme":"light","hideEventTypeDetails":false,"layout":"month_view"});
      `}</Script>
    </>
  );
}
