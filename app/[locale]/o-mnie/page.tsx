import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import CalModal from '@/components/ui/CalModal';
import TypewriterText from '@/components/ui/TypewriterText';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('meta');
  return {
    title: 'O mnie | Pixel Marketing',
    description: 'Paweł Worwa — właściciel Pixel Marketing. Strony internetowe, SEO, automatyzacje i AI dla polskich firm.',
  };
}

export default async function OmniePage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-[280px] sm:max-w-xs md:max-w-sm lg:max-w-md mx-auto">
              <img src="/images/pawel-worwa.png?v=2" alt="Paweł Worwa — Pixel Marketing" className="w-full h-auto object-cover" />
            </div>

            <div>
              <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3">O mnie</p>
              <h1 className="text-4xl sm:text-5xl font-heading font-bold mb-6">
                Cześć, jestem <span className="gradient-text">Paweł</span>
              </h1>
              <TypewriterText
                className="text-brand-gray leading-relaxed"
                speed={20}
                paragraphs={[
                  'Jestem właścicielem Pixel Network — firmy, która tworzy markę Pixel Marketing oraz wkrótce Pixel Akademia. Łączę tworzenie stron internetowych z nowoczesnym marketingiem cyfrowym. Od ponad 5 lat pomagam polskim firmom budować profesjonalną obecność online.',
                  'Moją pasją jest tworzenie rozwiązań, które nie tylko wyglądają świetnie, ale przede wszystkim przynoszą realne wyniki — więcej zapytań, więcej klientów, więcej sprzedaży.',
                  'Specjalizuję się w stronach internetowych, sklepach e-commerce, automatyzacjach biznesowych i sztucznej inteligencji. Łączę technologię z marketingiem, żeby Twój biznes mógł rosnąć szybciej.',
                ]}
              />
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-8">
                <Link href="/kontakt" className="btn-gradient">Napisz do mnie</Link>
                <CalModal label="Umów się na wideorozmowę" className="btn-outline" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MISJA & WARTOSCI ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3">Dlaczego ja</p>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold">Moje <span className="gradient-text">wartości</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'M13 10V3L4 14h7v7l9-11h-7z', color: 'text-brand-cyan', title: 'Skuteczność', desc: 'Nie robię stron "na pokaz". Każdy projekt to narzędzie sprzedażowe, które ma generować przychody.' },
              { icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z', color: 'text-brand-purple', title: 'Transparentność', desc: 'Jasna komunikacja, regularne statusy, żadnych ukrytych kosztów. Wiesz dokładnie za co płacisz.' },
              { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', color: 'text-brand-cyan', title: 'Partnerstwo', desc: 'Nie jestem "wykonawcą". Traktuję każdy projekt jak swój — doradzam, proponuję i wspieram długofalowo.' },
            ].map((val, idx) => (
              <div key={idx} className="service-card text-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center mx-auto mb-6">
                  <svg className={`w-7 h-7 ${val.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={val.icon} /></svg>
                </div>
                <h3 className="text-xl font-heading font-bold mb-3">{val.title}</h3>
                <p className="text-brand-gray text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DLACZEGO WARTO ===== */}
      <section className="py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3">Dlaczego warto</p>
              <h2 className="text-4xl font-heading font-bold mb-8">Co mnie <span className="gradient-text">wyróżnia</span></h2>
              <ul className="space-y-6">
                {[
                  { title: 'Jeden punkt kontaktu', desc: 'Strona, marketing, automatyzacje — wszystko w jednym miejscu. Bez przekazywania między agencjami.' },
                  { title: 'Nowoczesne technologie', desc: 'AI, automatyzacje, performance — używam najnowszych narzędzi, żeby dać Ci przewagę nad konkurencją.' },
                  { title: 'Szybka realizacja', desc: 'Strona gotowa w 2-3 tygodnie, nie miesiące. Cenię Twój czas tak samo jak swój.' },
                  { title: 'Wsparcie po wdrożeniu', desc: 'Nie znikam po oddaniu projektu. Dostajesz stałe wsparcie, poprawki i konsultacje.' },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-cyan to-brand-purple flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold mb-1">{item.title}</h4>
                      <p className="text-brand-gray text-sm">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                <div className="w-80 h-80 rounded-3xl bg-gradient-to-br from-brand-cyan/10 to-brand-purple/10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl font-heading font-extrabold gradient-text mb-2">5+</div>
                    <p className="text-brand-gray font-medium">lat na rynku</p>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 w-20 h-20 rounded-xl bg-brand-cyan/20 -z-10" />
                <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-xl bg-brand-purple/20 -z-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PORTFOLIO ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3">Portfolio</p>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold">Zrealizowane <span className="gradient-text">projekty</span></h2>
            <p className="text-brand-gray mt-4 max-w-2xl mx-auto">Wybrane realizacje — od stron wizytówek przez sklepy internetowe po automatyzacje AI.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { slug: 'w-home', img: '/images/case-study-whome.png', category: 'Strony WWW', title: 'W-Home — montaż okien, dachy płaskie', desc: 'Strona wizytówka dla firmy budowlanej W-Home z Wrocławia. Okna, bramy, drzwi, dachy płaskie — nowoczesny design z formularzem wyceny.', tech: ['WordPress', 'Responsywna', 'SEO'] },
              { slug: 'jubiler-asem', img: '/images/case-study-jubilerasem.png', category: 'E-commerce', title: 'Jubiler Asem — sklep jubilerski', desc: 'Sklep internetowy dla jubilera z pełną ofertą biżuterii: złoto, srebro, bransoletki, pierścionki. Integracja płatności i katalog produktów.', tech: ['WooCommerce', 'WordPress', 'SEO'] },
              { slug: 'greenstones', img: '/images/case-study-greenstones.pl.png', category: 'Strony WWW / SEO', title: 'Greenstones.pl — kamień dekoracyjny i ogrody', desc: 'Katalog produktów z przejrzystą kategoryzacją (grysy, otoczaki, łupki) i formularzami wyceny. Optymalizacja pod lokalne SEO.', tech: ['WordPress', 'Elementor', 'Lokalne SEO'] },
              { slug: 'wolmik', img: '/images/case-study-wolmik.pl.png', category: 'Strony WWW', title: 'Wolmik.pl — lider usług budowlanych', desc: 'Kompleksowy serwis łączący wynajem sprzętu, usługi brukarskie i inwestycje deweloperskie. Modułowa struktura z dedykowanymi formularzami kontaktowymi.', tech: ['WordPress', 'Elementor', 'Formularze'] },
              { slug: 'filipsc', img: '/images/case-study-filipsc.pl.png', category: 'Strony WWW / SEO', title: 'Filipsc.pl — 25 lat w transporcie kruszyw', desc: 'Odświeżenie wizerunku lidera transportu kruszyw we Wrocławiu. Social proof, czytelna prezentacja frakcji i formularz szybkiego kontaktu.', tech: ['WordPress', 'Elementor', 'Mobile-first'] },
              { slug: 'agent-centrum', img: '/images/case-study-agent-centrum.png', category: 'Automatyzacje / AI', title: 'Agent AI — Centrum Dowodzenia', desc: 'Centralny agent z bazą RAG (Supabase + Qdrant + Cohere Reranker) dyrygujący sub-agentami: pocztowy, kalendarz, grafik, handlowiec.', tech: ['n8n', 'RAG', 'Supabase', 'Qdrant', 'OpenAI', 'Multi-agent'] },
            ].map((project) => (
              <article key={project.slug} className="case-card group">
                <Link href={`/case-study/${project.slug}`} className="block aspect-video rounded-t-2xl bg-white overflow-hidden relative">
                  <img src={project.img} alt={project.title} className="case-card-screenshot" />
                  <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/60 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="text-white font-semibold text-sm bg-brand-cyan/90 px-4 py-2 rounded-full">Zobacz projekt</span>
                  </div>
                </Link>
                <div className="p-6 bg-white rounded-b-2xl border border-t-0 border-gray-100">
                  <span className="text-xs font-semibold text-brand-cyan uppercase tracking-wider">{project.category}</span>
                  <h3 className="font-heading font-bold text-lg mt-2 mb-2 group-hover:text-brand-cyan transition-colors">{project.title}</h3>
                  <p className="text-brand-gray text-sm leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs bg-brand-light text-brand-gray px-2.5 py-1 rounded-full">{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/case-study" className="btn-outline inline-flex items-center gap-2">
              Zobacz wszystkie realizacje
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 bg-brand-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-6">
            Chcesz dołączyć do <span className="gradient-text">grona klientów</span>?
          </h2>
          <p className="text-xl text-brand-gray mb-10 max-w-2xl mx-auto">
            Porozmawiajmy o Twoim projekcie — pierwsza konsultacja jest bezpłatna.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
            <Link href="/kontakt" className="btn-gradient">Napisz do mnie</Link>
            <CalModal label="Umów rozmowę" className="btn-outline" />
          </div>
        </div>
      </section>
    </>
  );
}
