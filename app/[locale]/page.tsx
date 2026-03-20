import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import Image from 'next/image';
import CounterSection from '@/components/ui/CounterSection';
import FaqAccordion from '@/components/ui/FaqAccordion';
import ContactForm from '@/components/ui/ContactForm';
import ProcessTimeline from '@/components/ui/ProcessTimeline';
import VideoModal from '@/components/ui/VideoModal';
import ContactModal from '@/components/ui/ContactModal';
import CalModal from '@/components/ui/CalModal';
import TypewriterText from '@/components/ui/TypewriterText';

const counters = [
  { target: 50, suffix: '+', label: 'Zrealizowanych projektów' },
  { target: 30, suffix: '+', label: 'Zadowolonych klientów' },
  { target: 5, suffix: '+', label: 'Lat doświadczenia' },
  { target: 100, suffix: '%', label: 'Zaangażowania' },
];

const faqItems = [
  {
    question: 'Ile kosztuje strona internetowa?',
    answer:
      'Ceny zaczynają się od 3 500 PLN netto za stronę firmową (pakiet Start). Dokładna wycena zależy od zakresu — ilości podstron, funkcjonalności, integracji. Wycenę dostajesz w ciągu 24h po rozmowie. Wszystkie ceny są netto i finalne — zero ukrytych kosztów.',
  },
  {
    question: 'Jak długo trwa realizacja strony?',
    answer:
      'Pakiet Start: 3-5 dni roboczych. Optimum: 7-14 dni. Premium: 14-21 dni. Elite: indywidualnie (3-6 tygodni). Czas liczymy od momentu podpisania umowy i otrzymania materiałów. Dostajesz regularne statusy postępu prac.',
  },
  {
    question: 'Czy muszę dostarczyć treści i zdjęcia?',
    answer:
      'Nie musisz mieć gotowych tekstów. Pomagam z copywritingiem i doradzam, jakie zdjęcia będą potrzebne. W pakietach Premium i Elite profesjonalny copywriting jest w cenie. Zdjęcia stockowe dobieram ja — Ty dostarczasz tylko zdjęcia swoich realizacji.',
  },
  {
    question: 'Jak wygląda kwestia płatności?',
    answer:
      'Zadatek 50% przy podpisaniu umowy (faktura zaliczkowa), reszta po rundzie poprawek — dostęp do strony przekazuję po opłaceniu faktury końcowej. Wystawiam fakturę VAT.',
  },
  {
    question: 'Czy pomagacie z hostingiem i domeną?',
    answer:
      'Tak. Doradzam najlepsze rozwiązanie pod Twoje potrzeby, pomagam z zakupem i konfiguracją domeny oraz hostingu. Jeśli masz już swój hosting — bez problemu pracuję na nim.',
  },
  {
    question: 'Co obejmuje gwarancja?',
    answer:
      'Gwarancja obejmuje poprawki techniczne, naprawę błędów i aktualizacje bezpieczeństwa. Czas gwarancji: od 1 do 24 miesięcy w zależności od pakietu. W pakiecie Elite — nieograniczone poprawki w okresie gwarancji.',
  },
  {
    question: 'Czy mogę później samodzielnie edytować stronę?',
    answer:
      'Tak. Dostajesz szkolenie z obsługi panelu administracyjnego (w pakietach Optimum+). Nagrywam wideo instruktażowe, żebyś mógł wrócić do niego w dowolnym momencie. Podstawowe zmiany (teksty, zdjęcia) zrobisz sam.',
  },
  {
    question: 'Działacie tylko z firmami budowlanymi?',
    answer:
      'Branża budowlana i usługi lokalne to nasza specjalizacja, ale nie jedyna. Pracujemy też z firmami z innych branż — e-commerce, gastronomia, beauty. Jeśli nie jesteś pewien, napisz — powiem szczerze czy będziemy dobrym wyborem.',
  },
];

export default async function HomePage() {
  const t = await getTranslations();

  return (
    <>
      {/* ===== HERO (two-column) ===== */}
      <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0e0e12]">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-brand-cyan/5 blur-3xl animate-float" data-speed="-0.15" />
          <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-brand-purple/5 blur-3xl animate-float-delayed" data-speed="0.1" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* LEFT: text + CTA */}
            <div>
              <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-4 animate-fade-in">Widoczni #1 w Google dla klientów z całej Polski</p>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-heading font-extrabold leading-snug mb-6 animate-fade-in text-white">
                Pomagamy firmom z&nbsp;każdego miasta Polski sprowadzać klientów dzięki <span className="gradient-text">lokalnemu SEO</span> i&nbsp;stronom&nbsp;www
              </h1>
              <TypewriterText
                className="text-gray-300 text-lg sm:text-xl mb-10"
                speed={25}
                paragraphs={[
                  '✓ Specjaliści od lokalnego SEO dla firm usługowych',
                  '✓ Case study branżowe dostępne na żądanie',
                  '✓ Skupieni na budownictwie i usługach lokalnych',
                ]}
              />
              <div className="flex flex-wrap gap-4 animate-fade-in-delay-2">
                <ContactModal />
                <VideoModal />
              </div>
            </div>

            {/* RIGHT: speeder rocket animation */}
            <div className="hidden lg:flex items-center justify-center animate-fade-in-delay">
              <div className="speeder-wrap">
                <div className="longfazers">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="speeder">
                  <span className="speeder-body">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </span>
                  <div className="base">
                    <span></span>
                    <div className="face"></div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===== CZYM SIE ZAJMUJEMY (chips) ===== */}
      <section id="services" className="py-24 bg-[#0e0e12] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full bg-brand-cyan/3 blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-brand-purple/3 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-4">Czym się zajmujemy?</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight mb-12">
            Jesteśmy specjalistami od stron<br className="hidden sm:block" /> oraz rzeczy związanych z <span className="google-text"><span className="google-g1">G</span><span className="google-o1">o</span><span className="google-o2">o</span><span className="google-g2">g</span><span className="google-l">l</span><span className="google-e">e</span></span>
          </h2>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-3xl mx-auto">
            {/* Primary chip (highlighted) */}
            <div className="relative">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 sm:-top-12 sm:-left-2 sm:translate-x-0 flex items-end gap-1 animate-pulse-slow">
                <span className="text-brand-cyan text-lg font-bold whitespace-nowrap drop-shadow-[0_0_8px_rgba(29,216,255,0.4)]" style={{ fontFamily: "'Caveat', cursive", fontSize: '1.4rem' }}>To nasza specjalność!</span>
                <svg className="w-5 h-5 text-brand-cyan/70 translate-y-1" fill="none" viewBox="0 0 20 20">
                  <path d="M4 2c4 3 6 8 6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                  <path d="M8 12l2 2-4 1 2-3z" fill="currentColor" />
                </svg>
              </div>
              <Link href="/uslugi/strony-internetowe" className="spec-chip spec-chip-active">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                Niestandardowe strony
              </Link>
            </div>

            <Link href="/uslugi/pozycjonowanie-seo" className="spec-chip">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              Pozycjonowanie (SEO)
            </Link>

            <Link href="/uslugi/kampanie-reklamowe" className="spec-chip">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>
              Reklamy sponsorowane
            </Link>

            <Link href="/uslugi/sklepy-ecommerce" className="spec-chip">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /></svg>
              Sklepy e-commerce
            </Link>

            <Link href="/uslugi/automatyzacje" className="spec-chip">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              Automatyzacje
            </Link>

            <Link href="/uslugi/agenci-ai" className="spec-chip">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
              Agenci AI
            </Link>

            <Link href="/kontakt" className="spec-chip">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              Wizytówki Google
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Z KIM DZIALAMY (marquee) ===== */}
      <section className="py-24 bg-[#0a0a10] relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-4">Z kim działamy?</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight mb-4">
              Sami fachowcy.<br /><span className="strikethrough-red">Zero</span> przypadków.
            </h2>
            <p className="text-gray-400 mt-6">Dla nas branża budowlana oznacza specjalistów od:</p>
          </div>

          {/* Industry cards - row 1 */}
          <div className="industry-marquee-wrap mb-4">
            <div className="industry-marquee-track">
              {[
                { icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1', label: 'Wykończenia wnętrz' },
                { icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', label: 'Klimatyzacje' },
                { icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z', label: 'Konstrukcje spawane' },
                { icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01', label: 'Malowanie' },
                { icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z', label: 'Ogrodnictwo' },
                { icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', label: 'Aranżacja ogrodów' },
                { icon: 'M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z', label: 'Baseny' },
              ].flatMap((item, idx) => [
                <div key={`r1-${idx}`} className="industry-card">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={item.icon} /></svg>
                  {item.label}
                </div>,
                <div key={`r1-dup-${idx}`} className="industry-card">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={item.icon} /></svg>
                  {item.label}
                </div>,
              ])}
            </div>
          </div>

          {/* Industry cards - row 2 (reverse) */}
          <div className="industry-marquee-wrap">
            <div className="industry-marquee-track industry-marquee-reverse">
              {[
                { icon: 'M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4', label: 'Smart Home' },
                { icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z', label: 'Alarmy / Monitoring' },
                { icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 8a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1v-2z', label: 'Rolety / Moskitiery' },
                { icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', label: 'Szamba / Oczyszczalnie' },
                { icon: 'M13 10V3L4 14h7v7l9-11h-7z', label: 'Hydraulika / Instalacje' },
                { icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1', label: 'Zadaszenia / Tarasy' },
                { icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z', label: 'Fotowoltaika' },
              ].flatMap((item, idx) => [
                <div key={`r2-${idx}`} className="industry-card">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={item.icon} /></svg>
                  {item.label}
                </div>,
                <div key={`r2-dup-${idx}`} className="industry-card">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={item.icon} /></svg>
                  {item.label}
                </div>,
              ])}
            </div>
          </div>
        </div>
      </section>

      {/* ===== DLA KOGO SA NASZE USLUGI ===== */}
      <section className="py-24 bg-[#0a0a10] relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="text-[12rem] sm:text-[16rem] font-heading font-extrabold text-white/[0.02] uppercase tracking-wider">Pixel</span>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-4">Dla kogo są nasze usługi?</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight">
              Sprawdź czy będziemy dla siebie<br /><span className="gradient-text italic">najlepszym wyborem!</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* LEFT: Pain points */}
            <div className="painpoint-card rounded-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-white">Jeśli to brzmi znajomo...</h3>
                <span className="text-4xl">🤔</span>
              </div>
              <div className="space-y-6">
                {[
                  { icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', text: 'Jesteś zapracowany i zmęczony stroną, która nie przynosi efektów lub jej brakiem?' },
                  { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', text: 'Dostajesz masę ofert od agencji, ale nikt nie zna Twojej branży i wszyscy wydają Ci się tacy sami?' },
                  { icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z', text: 'Masz lepszą usługę niż konkurencja, ale klienci nie mogą Cię znaleźć?' },
                  { icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z', text: 'Nie masz rozpoznawalnej i silnej marki, dlatego musisz walczyć o klienta ceną?' },
                  { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', text: 'Masz stronę, która zatrzymała się w czasie i nie oddaje tego na jakim poziomie jest Twoja firma?' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={item.icon} /></svg>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Solutions */}
            <div className="solution-card rounded-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-white">To dobrze trafiłeś!</h3>
                <span className="text-4xl">😎</span>
              </div>
              <div className="space-y-6">
                {[
                  { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', text: 'Przejmujemy obowiązki związane z internetem. Wszystko załatwisz z nami w mniej niż 2h' },
                  { icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4', text: 'Działamy wyłącznie z firmami budowlanymi, dlatego wiemy co działa i jak zdobyć zaufanie Twoich klientów' },
                  { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z', text: 'Sprawiamy, że stajesz się widoczny w Twoim obszarze działania' },
                  { icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z', text: 'Pomagamy Ci być firmą, która zostaje w pamięci i buduje siatkę poleceń' },
                  { icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', text: 'Strona z nami to inwestycja, która zwraca się po kilku klientach i przynosi następnych przez lata, bez wysiłku' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-5 h-5 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={item.icon} /></svg>
                    </div>
                    <p className="text-white text-sm leading-relaxed font-medium">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <CounterSection counters={counters} />

      {/* ===== PROCES ===== */}
      <section id="process" className="py-24 bg-[#0a0a10] relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="text-[10rem] sm:text-[14rem] font-heading font-extrabold text-white/[0.015] uppercase">Proces</span>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3">Współpraca krok po kroku</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white">Jak wygląda <span className="gradient-text">współpraca?</span></h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto">Od pierwszego kontaktu do gotowej strony — przejrzysty proces bez niespodzianek.</p>
          </div>

          <ProcessTimeline />
        </div>
      </section>

      {/* ===== DLACZEGO MY (comparison table) ===== */}
      <section className="py-24 bg-brand-light overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3">Dlaczego my?</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold">Jakie masz opcje i dlaczego<br />jesteśmy <span className="gradient-text">najlepszym wyborem?</span></h2>
            <p className="text-brand-gray mt-4 max-w-xl mx-auto">Stronę jak dom stawia się raz na wiele lat, dlatego przy jej budowie warto wybrać odpowiednio</p>
          </div>

          <div className="compare-table-wrap mt-12">
            <table className="compare-table">
              <thead>
                <tr>
                  <th className="compare-th-label"></th>
                  <th className="compare-th-us">
                    <div className="flex flex-col items-center gap-2">
                      <img src="/images/logo-dark.png" alt="Pixel Marketing" className="h-8 w-auto dark:hidden" />
                      <img src="/images/biale logo png.png" alt="Pixel Marketing" className="h-8 w-auto hidden dark:block" />
                    </div>
                  </th>
                  <th className="compare-th-other">
                    <span className="font-semibold text-sm">Korporacje / inne agencje</span>
                  </th>
                  <th className="compare-th-other">
                    <span className="font-semibold text-sm">Znajomy &quot;informatyk&quot;</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
                    label: 'Kontakt',
                    us: 'Kontaktujesz się bezpośrednio z osobą, która robi Twoją stronę. Odpowiedzi w ciągu 24h.',
                    corp: 'Odpowiedź na maila zajmuje tygodnie, a po rozliczeniu kontakt się urywa...',
                    friend: 'W ciągu dnia jest w drugiej pracy, a kiedy trzeba działać szybko, czekasz na terminy...',
                  },
                  {
                    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
                    label: 'Zaangażowanie',
                    us: 'Rozmawiamy z Tobą i chcemy Cię poznać. Działamy, żeby przynieść Twojej firmie realny zysk.',
                    corp: 'Zero pytań. Praca na jedno kopyto. Interesują ich Twoje pieniądze, a nie Twoja firma...',
                    friend: 'Działa po omacku, bez planu i bez strategii...',
                  },
                  {
                    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
                    label: 'Projekt strony',
                    us: 'Projekt strony jest szyty na miarę wyłącznie dla Ciebie, przez nas — od zera.',
                    corp: 'Dostajesz gotowy szablon, taki sam jak tysiące innych stron...',
                    friend: 'Projekt strony? Na to nie ma czasu. Od razu robi stronę na wyczucie...',
                  },
                  {
                    icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
                    label: 'Pozycjonowanie',
                    us: 'Autorskie narzędzia i strategia dostosowana do tego jak i gdzie działasz.',
                    corp: 'Szczątkowe optymalizacje za miesięczne opłaty przekraczające Twój budżet...',
                    friend: 'Nie umie lub nie chce mu się robić, dlatego się wykręca...',
                  },
                  {
                    icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z',
                    label: 'Wsparcie',
                    us: 'Pełna obsługa, poprawki, rozbudowa, usługi dodatkowe. Wszystko w jednym miejscu.',
                    corp: 'Jak już zapłacisz, to następny kontakt będzie przy najbliższej fakturze do opłacenia...',
                    friend: 'Nie wiadomo nawet czy jeszcze się tym zajmuje, kiedy czegoś potrzebujesz...',
                  },
                  {
                    icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
                    label: 'Wyniki',
                    us: 'Strona, która przynosi klientów i pracuje dla Ciebie latami z możliwościami dalszego rozwoju.',
                    corp: 'Strona jak strona. Ładnie wygląda, ale klientów brak...',
                    friend: 'Brak wiedzy i narzędzi, żeby zapewnić ruch i klientów...',
                  },
                  {
                    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
                    label: 'Znajomość branży',
                    us: 'Pracujemy tylko z firmami z usługami budowlanymi, dlatego wiemy, co działa.',
                    corp: 'Rzucają trudnymi pojęciami udając, że wiedzą co robią, ale nie ma to przekładu na rzeczywistość...',
                    friend: 'Nie zna specyfiki branży, robi wszystko dla wszystkich tak samo...',
                  },
                ].map((row, idx) => (
                  <tr key={idx}>
                    <td className="compare-label">
                      <svg className="w-5 h-5 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={row.icon} /></svg>
                      {row.label}
                    </td>
                    <td className="compare-us">{row.us}</td>
                    <td className="compare-other">{row.corp}</td>
                    <td className="compare-other">{row.friend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section id="faq" className="py-24 bg-[#0a0a10]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white">Najczęściej zadawane <span className="gradient-text">pytania</span></h2>
          </div>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-6">
            {t('cta.title')} <span className="gradient-text">{t('cta.title_highlight')}</span>?
          </h2>
          <p className="text-xl text-brand-gray mb-10 max-w-2xl mx-auto">
            {t('cta.description')}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/kontakt" className="btn-gradient">{t('cta.primary')}</Link>
            <CalModal label={t('cta.secondary')} className="btn-outline" />
          </div>
        </div>
      </section>
    </>
  );
}
