import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ui/ContactForm';

export const metadata: Metadata = {
  title: 'Agenci AI | Pixel Marketing',
  description: 'Chatboty, asystenci głosowi i automatyzacja CRM oparta na sztucznej inteligencji — AI pracuje 24/7.',
};

const features = [
  { icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z', title: 'Chatboty', desc: 'Na stronę, Messenger, WhatsApp — odpowiadają 24/7.' },
  { icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z', title: 'Asystenci głosowi', desc: 'Voiceflow — obsługa klienta głosem.' },
  { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', title: 'CRM z AI', desc: 'Automatyczna kwalifikacja leadów i follow-upy.' },
  { icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4', title: 'Baza wiedzy RAG', desc: 'AI, które zna Twój biznes od podszewki.' },
];

const agents = [
  { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', color: 'text-brand-cyan', title: 'Agent Pocztowy', desc: 'Automatyczna obsługa maili, odpowiedzi i follow-upy.' },
  { icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', color: 'text-brand-purple', title: 'Agent Kalendarz', desc: 'Zarządzanie terminami, rezerwacje i przypomnienia.' },
  { icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', color: 'text-brand-cyan', title: 'Agent Grafik', desc: 'Generowanie grafik i kreacji marketingowych.' },
  { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', color: 'text-brand-purple', title: 'Agent Handlowiec', desc: 'Scraping grup na Facebooku, pozyskiwanie leadów i kontakt.' },
];

const techTags = ['n8n', 'RAG', 'Supabase', 'Qdrant', 'OpenAI', 'Cohere Reranker', 'Google Drive', 'Multi-agent'];

export default function AgenciAiPage() {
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
            Agenci <span className="gradient-text">AI</span>
          </h1>
          <p className="text-xl text-brand-gray max-w-2xl mx-auto">
            Chatboty, asystenci głosowi i automatyzacja CRM oparta na sztucznej inteligencji — AI pracuje 24/7.
          </p>
        </div>
      </section>

      {/* ===== DETAILS ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="hidden lg:block">
              <img src="/images/uslugi/agenci-ai.jpg" alt="Agenci AI — Pixel Marketing" className="rounded-2xl shadow-lg w-full" />
            </div>
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">AI, które pracuje za Ciebie</h2>
              <p className="text-brand-gray leading-relaxed mb-6">
                Wdrażam chatboty, asystentów głosowych i automatyzację CRM opartą na sztucznej inteligencji. AI pracuje dla Twojej firmy 24/7 — odpowiada na pytania klientów, kwalifikuje leady i wspiera sprzedaż.
              </p>
              <p className="text-brand-gray leading-relaxed mb-6">
                Wykorzystuję najnowsze technologie — Voiceflow, Claude, GPT, RAG — żeby dostarczyć rozwiązanie, które naprawdę rozumie Twój biznes.
              </p>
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
                <svg className="w-8 h-8 text-brand-purple mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feat.icon} /></svg>
                <h3 className="font-heading font-semibold mb-2">{feat.title}</h3>
                <p className="text-brand-gray text-sm">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== REALIZACJA — Agent AI Centrum Dowodzenia ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-brand-cyan font-semibold text-sm uppercase tracking-wider mb-3">Realizacja</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold">Agent AI — <span className="gradient-text">Centrum Dowodzenia</span></h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img src="/images/case-study-agent-centrum.png" alt="Agent AI — Centrum Dowodzenia — workflow n8n" className="rounded-2xl shadow-xl border border-gray-100 w-full" />
            </div>
            <div>
              <h3 className="text-2xl font-heading font-bold mb-4">Centralny agent z bazą RAG</h3>
              <p className="text-brand-gray leading-relaxed mb-4">
                System multi-agentowy oparty na n8n i AI. Centralny agent połączony z bazą wiedzy RAG dyryguje zespołem wyspecjalizowanych agentów.
              </p>
              <p className="text-brand-gray leading-relaxed mb-6">
                Automatyczny monitoring plików na Dysku Google, przetwarzanie dokumentów (PDF, DOCX, CSV, XLSX), tworzenie wektorów z OpenAI, zapis w Supabase + Qdrant, wyszukiwanie z Cohere Reranker. Czyści bazę po usunięciu pliku.
              </p>
              <ul className="space-y-3 mb-6">
                {agents.map((agent, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className={`w-4 h-4 ${agent.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={agent.icon} /></svg>
                    </span>
                    <div>
                      <p className="font-semibold text-sm">{agent.title}</p>
                      <p className="text-brand-gray text-sm">{agent.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {techTags.map((tag) => (
                  <span key={tag} className="text-xs bg-brand-light text-brand-gray px-2.5 py-1 rounded-full">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT FORM ===== */}
      <section className="py-24 bg-brand-light">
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
