'use client';

import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import CalModal from '@/components/ui/CalModal';

interface ContactFormProps {
  /** "full" = z nagłówkiem, labelami, szybkimi linkami (strona /kontakt). "compact" = sam formularz (CTA na usługach). */
  variant?: 'full' | 'compact';
}

export default function ContactForm({ variant = 'compact' }: ContactFormProps) {
  const t = useTranslations('contact.form');
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileInstance>(null);

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (siteKey && !turnstileToken) {
      setError(true);
      return;
    }

    setLoading(true);
    setError(false);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      const res = await fetch('/api/kontakt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          ...(turnstileToken ? { turnstileToken } : {}),
        }),
      });
      const result = await res.json();
      if (result.success) {
        router.push('/dziekujemy');
      } else {
        setError(true);
        turnstileRef.current?.reset();
        setTurnstileToken(null);
      }
    } catch {
      setError(true);
      turnstileRef.current?.reset();
      setTurnstileToken(null);
    } finally {
      setLoading(false);
    }
  }

  const turnstileWidget = siteKey ? (
    <Turnstile
      ref={turnstileRef}
      siteKey={siteKey}
      onSuccess={(token) => setTurnstileToken(token)}
      onError={() => setTurnstileToken(null)}
      onExpire={() => setTurnstileToken(null)}
      options={{ theme: 'light', size: 'flexible' }}
    />
  ) : null;

  // Compact = sam formularz bez wrappera
  if (variant === 'compact') {
    return (
      <form id="contact-form" onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="uiverse-input-wrap">
          <svg className="w-5 h-5 text-brand-gray flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
          <input type="text" name="name" required placeholder={t('name')} className="uiverse-input" />
        </div>
        <div className="uiverse-input-wrap">
          <svg className="w-5 h-5 text-brand-gray flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          <input type="email" name="email" required placeholder={t('email')} className="uiverse-input" />
        </div>
        <div className="uiverse-input-wrap">
          <svg className="w-5 h-5 text-brand-gray flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          <input type="tel" name="phone" placeholder={t('phone')} className="uiverse-input" />
        </div>
        <div className="uiverse-textarea-wrap">
          <svg className="w-5 h-5 text-brand-gray flex-shrink-0 mt-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
          <textarea name="message" required placeholder={t('message')} className="uiverse-input" rows={4} />
        </div>
        {turnstileWidget}
        <button type="submit" disabled={loading || (!!siteKey && !turnstileToken)} className="uiverse-submit">
          <span>{loading ? t('sending') : t('submit')}</span>
        </button>
        {error && <p className="text-red-500 text-sm text-center">{t('error')}</p>}
      </form>
    );
  }

  // Full = strona /kontakt — z nagłówkiem, labelami, szybkimi linkami
  return (
    <div className="uiverse-form bg-white rounded-2xl p-5 sm:p-10 shadow-sm border border-gray-100">
      <h2 className="text-2xl sm:text-3xl font-heading font-bold mb-2">
        Wyślij wiadomość
      </h2>
      <p className="text-brand-gray text-sm mb-8">Odpowiem w ciągu 24h z bezpłatną wyceną.</p>

      <form id="contact-form" onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-brand-dark">Imię i nazwisko</label>
          <div className="uiverse-input-wrap">
            <svg className="w-5 h-5 text-brand-gray/50 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
            <input type="text" name="name" required className="uiverse-input" placeholder="Jan Kowalski" />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-brand-dark">E-mail</label>
          <div className="uiverse-input-wrap">
            <svg className="w-5 h-5 text-brand-gray/50 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            <input type="email" name="email" required className="uiverse-input" placeholder="jan@firma.pl" />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-brand-dark">Telefon</label>
          <div className="uiverse-input-wrap">
            <svg className="w-5 h-5 text-brand-gray/50 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            <input type="tel" name="phone" className="uiverse-input" placeholder="+48 123 456 789" />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-brand-dark">Wiadomość</label>
          <div className="uiverse-textarea-wrap">
            <svg className="w-5 h-5 text-brand-gray/50 flex-shrink-0 mt-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
            <textarea name="message" rows={5} required className="uiverse-input resize-y" placeholder="Opisz krótko swój projekt lub pytanie..." />
          </div>
        </div>

        <label className="flex items-start gap-3 cursor-pointer group">
          <input type="checkbox" name="privacy" required className="mt-1 w-4 h-4 rounded border-gray-300 text-brand-cyan focus:ring-brand-cyan focus:ring-offset-0 focus:ring-2 accent-[#1DD8FF]" />
          <span className="text-xs text-brand-gray leading-relaxed group-hover:text-brand-dark transition-colors">
            Akceptuję <a href="/polityka-prywatnosci" className="text-brand-cyan hover:underline">politykę prywatności</a>. Twoje dane posłużą nam tylko do kontaktu.
          </span>
        </label>

        {turnstileWidget}
        <button type="submit" disabled={loading || (!!siteKey && !turnstileToken)} className="uiverse-submit mt-2">
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
              Wysyłanie...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              Wyślij wiadomość
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </span>
          )}
        </button>

        <div className="flex items-center gap-3 my-1">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-brand-gray">lub</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-1 sm:gap-3">
          <a href="tel:+48537163074" className="uiverse-alt-btn text-xs sm:text-sm !py-2.5 sm:!py-3">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            <span className="hidden sm:inline">Zadzwoń: +48 537 163 074</span>
            <span className="sm:hidden">Zadzwoń</span>
          </a>
          <CalModal label="" className="uiverse-alt-btn text-xs sm:text-sm !py-2.5 sm:!py-3">
            <span className="uiverse-alt-btn text-xs sm:text-sm !py-2.5 sm:!py-3 inline-flex items-center gap-2">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-brand-purple flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              <span className="hidden sm:inline">Zarezerwuj konsultację</span>
              <span className="sm:hidden">Konsultacja</span>
            </span>
          </CalModal>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm text-center">
            Błąd wysyłania. Napisz na biuro@pixelmarketing.pl
          </div>
        )}
      </form>
    </div>
  );
}
