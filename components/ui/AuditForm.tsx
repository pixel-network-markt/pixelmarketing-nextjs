'use client';

import { useState } from 'react';

export default function AuditForm() {
  const [domain, setDomain] = useState('');
  const [status, setStatus] = useState<{ text: string; color: string } | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    const clean = domain.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^www\./, '');
    if (!clean) {
      setStatus({ text: 'Wpisz adres strony.', color: 'text-red-400' });
      return;
    }
    const pattern = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z]{2,})+$/;
    if (!pattern.test(clean)) {
      setStatus({ text: 'Podaj poprawny adres, np. twojafirma.pl', color: 'text-red-400' });
      return;
    }

    setLoading(true);
    setStatus({ text: 'Wysyłam zapytanie...', color: 'text-brand-cyan' });

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain: clean }),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus({ text: 'Gotowe! Raport wyślemy na maila w ciągu 24h.', color: 'text-green-400' });
        setDomain('');
      } else {
        setStatus({ text: data.error || 'Coś poszło nie tak. Spróbuj ponownie.', color: 'text-red-400' });
      }
    } catch {
      setStatus({ text: 'Błąd połączenia. Spróbuj ponownie.', color: 'text-red-400' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="audit-input-wrap relative flex items-center justify-center">
      <div className="audit-glow" />
      <div className="audit-darkBorderBg" />
      <div className="audit-white" />
      <div className="audit-border" />
      <svg className="absolute left-4 w-5 h-5 text-brand-gray z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
      <input
        type="text"
        value={domain}
        onChange={(e) => setDomain(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        placeholder="twojafirma.pl"
        className="audit-input relative z-10"
      />
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="audit-submit-btn z-10"
      >
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </button>
      {status && (
        <p className={`text-sm mt-4 absolute -bottom-8 left-0 right-0 text-center ${status.color}`}>{status.text}</p>
      )}
    </div>
  );
}
