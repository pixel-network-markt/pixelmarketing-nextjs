'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';

export default function ContactModal() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileInstance>(null);

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const close = useCallback(() => {
    setOpen(false);
    if (typeof window !== 'undefined' && (window as any)._lenis) {
      (window as any)._lenis.start();
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, close]);

  // Expose open function globally so other buttons can trigger it
  useEffect(() => {
    (window as any)._openContactModal = () => {
      setOpen(true);
      setSuccess(false);
      setError(false);
      if (typeof window !== 'undefined' && (window as any)._lenis) {
        (window as any)._lenis.stop();
      }
    };
  }, []);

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
          name: data.name,
          email: data.email,
          phone: data.phone,
          message: `Firma: ${data.company || '—'}\nZapytanie z formularza popup "Poznajmy się"`,
          ...(turnstileToken ? { turnstileToken } : {}),
        }),
      });
      const result = await res.json();
      if (result.success) {
        setSuccess(true);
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

  return (
    <>
      {/* Trigger button */}
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          setSuccess(false);
          setError(false);
          if (typeof window !== 'undefined' && (window as any)._lenis) {
            (window as any)._lenis.stop();
          }
        }}
        className="btn-gradient"
      >
        Porozmawiajmy
      </button>

      {/* Modal — rendered via portal to document.body */}
      {open && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
            onClick={close}
          />

          {/* Modal card */}
          <div className="relative w-full max-w-md bg-[#16161a] rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-scale-in">
            {/* Close button */}
            <button
              type="button"
              onClick={close}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            {/* Glow effect top */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[2px]" style={{ background: 'linear-gradient(90deg, transparent, #1DD8FF, #AF81F3, transparent)' }} />

            <div className="p-8 pt-10">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>
                </div>
                <h3 className="text-2xl font-heading font-bold text-white mb-2">Poznajmy się!</h3>
                <p className="text-gray-400 text-sm">Wypełnij prosty formularz, a&nbsp;my skontaktujemy się z&nbsp;Tobą i&nbsp;powiemy jak możemy Ci pomóc.</p>
              </div>

              {success ? (
                <div className="text-center py-6">
                  <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-7 h-7 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <p className="text-white font-heading font-bold text-lg mb-2">Dziękuję!</p>
                  <p className="text-gray-400 text-sm">Wiadomość wysłana. Odpowiem w ciągu 24h.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="modal-input-wrap">
                    <svg className="w-5 h-5 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    <input type="text" name="name" required placeholder="Podaj Twoje imię" className="modal-input" />
                  </div>

                  <div className="modal-input-wrap">
                    <svg className="w-5 h-5 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                    <input type="text" name="company" placeholder="Jak nazywa się Twoja firma?" className="modal-input" />
                  </div>

                  <div className="modal-input-wrap">
                    <svg className="w-5 h-5 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    <input type="tel" name="phone" required placeholder="Podaj numer telefonu" className="modal-input" />
                  </div>

                  <div className="modal-input-wrap">
                    <svg className="w-5 h-5 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    <input type="email" name="email" required placeholder="Podaj adres e-mail" className="modal-input" />
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input type="checkbox" name="privacy" required className="mt-1 w-4 h-4 rounded border-gray-600 bg-transparent text-brand-cyan focus:ring-brand-cyan focus:ring-offset-0 focus:ring-2 accent-[#1DD8FF]" />
                    <span className="text-xs text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                      Akceptuję <Link href="/polityka-prywatnosci" className="text-brand-cyan hover:underline">politykę prywatności</Link>. Twoje dane posłużą nam tylko do kontaktu.
                    </span>
                  </label>

                  {siteKey && (
                    <Turnstile
                      ref={turnstileRef}
                      siteKey={siteKey}
                      onSuccess={(token) => setTurnstileToken(token)}
                      onError={() => setTurnstileToken(null)}
                      onExpire={() => setTurnstileToken(null)}
                      options={{ theme: 'dark', size: 'flexible' }}
                    />
                  )}

                  <button type="submit" disabled={loading || (!!siteKey && !turnstileToken)} className="w-full py-3.5 rounded-xl font-semibold text-white text-sm relative overflow-hidden z-10 transition-all duration-300 modal-submit-btn">
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                        Wysyłanie...
                      </span>
                    ) : (
                      <>
                        Wyślij wiadomość
                        <svg className="w-4 h-4 inline ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                      </>
                    )}
                  </button>

                  {error && (
                    <p className="text-red-400 text-sm text-center">Błąd wysyłania. Napisz na biuro@pixelmarketing.pl</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
