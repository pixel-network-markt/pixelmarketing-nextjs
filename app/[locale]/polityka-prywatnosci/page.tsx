import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Polityka prywatności | Pixel Marketing',
  description: 'Sposób przetwarzania Twoich danych osobowych na stronie pixelmarketing.pl',
};

export default function PolitykaPrywatnosciPage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold mb-6">
            Polityka <span className="gradient-text">prywatności</span>
          </h1>
          <p className="text-xl text-brand-gray max-w-2xl mx-auto">
            Sposób przetwarzania Twoich danych osobowych na stronie pixelmarketing.pl
          </p>
        </div>
      </section>

      {/* ===== CONTENT ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-gray max-w-none">

          <p>Na dobry początek — super, że odwiedziłeś naszą stronę pixelmarketing.pl (witryna należąca do marki Pixel Network Paweł Worwa)! Sposób przetwarzania przez nas Twoich danych osobowych nie jest Ci obojętny. Poniżej znajdziesz cele, podstawy prawne oraz okres przetwarzania danych osobowych wskazane odrębnie w stosunku do każdego celu przetwarzania danych.</p>

          <p>Twoje dane są z nami bezpieczne. Zapewniamy poufność wszelkich przekazanych nam danych, chronimy je przed dostępem osób do tego nieuprawnionych oraz podejmujemy odpowiednie środki bezpieczeństwa i ochrony danych osobowych wymaganych przez przepisy o ochronie danych osobowych.</p>

          <h2>1. Informacje ogólne</h2>

          <p><strong>1.1.</strong> Administratorem Twoich danych osobowych jest <strong>Pixel Network Paweł Worwa</strong>, ul. Mickiewicza 1a/10, 55-300 Środa Śląska, NIP: 9131612760. W razie jakichkolwiek wątpliwości związanych z polityką prywatności, w każdej chwili możesz skontaktować się z nami, wysyłając wiadomość na adres: <a href="mailto:biuro@pixelmarketing.pl" className="text-brand-cyan hover:underline">biuro@pixelmarketing.pl</a></p>

          <p><strong>1.2.</strong> RODO (Rozporządzenie Parlamentu Europejskiego i Rady (UE) 2016/679) przyznaje Ci następujące prawa:</p>
          <ul>
            <li>prawo dostępu do danych oraz otrzymania ich kopii,</li>
            <li>prawo do sprostowania danych,</li>
            <li>prawo do usunięcia danych,</li>
            <li>prawo do ograniczenia przetwarzania,</li>
            <li>prawo do sprzeciwu,</li>
            <li>prawo do przenoszenia danych,</li>
            <li>prawo do wniesienia skargi do Prezesa UODO.</li>
          </ul>

          <p><strong>1.3.</strong> Twoje dane mogą być przetwarzane przez podmioty trzecie (np. dostawców hostingu, poczty e-mail, obsługi strony, prawników, biuro rachunkowe), a także mogą być udostępniane organom państwowym, jeżeli wymagają tego przepisy prawa.</p>

          <p><strong>1.4.</strong> Dane mogą być przekazywane poza Europejski Obszar Gospodarczy (np. do Google, Meta, MailerLite) — zawsze zgodnie z RODO.</p>

          <p><strong>1.5.</strong> Korzystamy z narzędzi do profilowania i reklamy behawioralnej, jednak nie wpływa to istotnie na Twoją sytuację jako klienta.</p>

          <h2>2. Cele i czynności przetwarzania danych osobowych</h2>

          <h3>2.1. Kontakt</h3>
          <ul>
            <li><strong>Dane:</strong> imię, e-mail, treść wiadomości</li>
            <li><strong>Cel:</strong> nawiązanie kontaktu</li>
            <li><strong>Podstawa:</strong> art. 6 ust. 1 lit. f RODO (uzasadniony interes)</li>
            <li><strong>Okres:</strong> do czasu zakończenia kontaktu + archiwizacja</li>
          </ul>

          <h3>2.2. Newsletter / MailerLite</h3>
          <ul>
            <li><strong>Dane:</strong> imię, e-mail</li>
            <li><strong>Cel:</strong> przesyłanie newslettera i informacji marketingowych</li>
            <li><strong>Podstawa:</strong> art. 6 ust. 1 lit. a RODO (zgoda)</li>
            <li><strong>Okres:</strong> do czasu cofnięcia zgody</li>
            <li><strong>Dane przetwarzane przez:</strong> MailerLite (UAB MailerLite, Litwa) jako podmiot przetwarzający</li>
          </ul>

          <h3>2.3. Konto użytkownika</h3>
          <ul>
            <li><strong>Dane:</strong> e-mail, hasło (opcjonalnie imię/nazwisko)</li>
            <li><strong>Cel:</strong> zapewnienie dostępu do konta użytkownika</li>
            <li><strong>Podstawa:</strong> art. 6 ust. 1 lit. b i f RODO</li>
            <li><strong>Okres:</strong> do czasu usunięcia konta + archiwizacja</li>
          </ul>

          <h3>2.4. Zamówienia</h3>
          <ul>
            <li><strong>Dane:</strong> imię i nazwisko, dane firmy, e-mail, telefon, NIP, adres dostawy i rozliczeniowy</li>
            <li><strong>Cel:</strong> realizacja zamówienia, fakturowanie, cele księgowe i marketing własny</li>
            <li><strong>Podstawa:</strong> art. 6 ust. 1 lit. b, c i f RODO</li>
            <li><strong>Okres:</strong> do czasu przedawnienia roszczeń i wymaganych przepisów prawa</li>
          </ul>

          <h3>2.5. Reklamacje i odstąpienie od umowy</h3>
          <ul>
            <li><strong>Dane:</strong> imię, nazwisko, adres, e-mail, nr konta</li>
            <li><strong>Cel:</strong> rozpatrzenie reklamacji, zwrotów</li>
            <li><strong>Podstawa:</strong> art. 6 ust. 1 lit. c i f RODO</li>
            <li><strong>Okres:</strong> zgodnie z przepisami prawa i terminami przedawnienia</li>
          </ul>

          <h2>3. Pliki cookies i narzędzia analityczne</h2>

          <p><strong>3.1. Pliki cookies</strong> — stosujemy pliki cookies własne i podmiotów trzecich (Google, Facebook, TikTok, YouTube). Masz możliwość zarządzania nimi z poziomu przeglądarki lub mechanizmu na stronie.</p>

          <p><strong>3.2. Logi serwera</strong> — zapisujemy dane techniczne (adres IP, przeglądarka, data), które nie służą identyfikacji.</p>

          <p><strong>3.3. Google Analytics / Ads / Tag Manager</strong> — analityka, remarketing. Dane przetwarzane zgodnie z polityką prywatności Google.</p>

          <p><strong>3.4. Facebook Pixel / Meta Insights</strong> — analityka i marketing. Dane zgodnie z polityką Meta.</p>

          <p><strong>3.5. TikTok Pixel</strong> — remarketing i analityka. Dane zgodnie z polityką prywatności TikTok.</p>

          <h2>Kontakt</h2>
          <p>W razie pytań lub chęci realizacji swoich praw — napisz do nas: <a href="mailto:biuro@pixelmarketing.pl" className="text-brand-cyan hover:underline">biuro@pixelmarketing.pl</a></p>

        </div>
      </section>
    </>
  );
}
