'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

export default function FloatingContact() {
  const t = useTranslations('footer');
  const [open, setOpen] = useState(false);

  const options = [
    { href: 'tel:+48537163074', label: t('quick_call'), color: 'bg-green-500', icon: <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg> },
    { href: 'mailto:biuro@pixelmarketing.pl', label: t('quick_message'), color: 'bg-brand-cyan', icon: <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg> },
    { action: 'cal', label: t('book_meeting'), color: 'bg-brand-purple', icon: <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg> },
  ];

  return (
    <div id="quick-contact" className="fixed bottom-6 right-6 z-50">
      <div className={`mb-3 space-y-2 ${open ? '' : 'hidden'}`}>
        {options.map((opt, i) => {
          const isCalAction = 'action' in opt && opt.action === 'cal';

          if (isCalAction) {
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  if (typeof window !== 'undefined' && (window as any)._openCalModal) {
                    (window as any)._openCalModal();
                  }
                }}
                className="quick-contact-option flex items-center gap-3 bg-white rounded-full pl-4 pr-5 py-3 shadow-lg border border-gray-100 hover:border-brand-cyan transition-all group w-full text-left"
                style={{
                  opacity: open ? 1 : 0,
                  transform: open ? 'translateY(0)' : 'translateY(10px)',
                  transitionDelay: open ? `${i * 80}ms` : '0ms',
                }}
              >
                <div className={`w-10 h-10 rounded-full ${opt.color} flex items-center justify-center flex-shrink-0`}>
                  {opt.icon}
                </div>
                <span className="text-sm font-medium text-brand-dark group-hover:text-brand-cyan transition-colors whitespace-nowrap">{opt.label}</span>
              </button>
            );
          }

          return (
            <a
              key={i}
              href={(opt as any).href}
              target={(opt as any).href?.startsWith('http') ? '_blank' : undefined}
              rel={(opt as any).href?.startsWith('http') ? 'noopener' : undefined}
              className="quick-contact-option flex items-center gap-3 bg-white rounded-full pl-4 pr-5 py-3 shadow-lg border border-gray-100 hover:border-brand-cyan transition-all group"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? 'translateY(0)' : 'translateY(10px)',
                transitionDelay: open ? `${i * 80}ms` : '0ms',
              }}
            >
              <div className={`w-10 h-10 rounded-full ${opt.color} flex items-center justify-center flex-shrink-0`}>
                {opt.icon}
              </div>
              <span className="text-sm font-medium text-brand-dark group-hover:text-brand-cyan transition-colors whitespace-nowrap">{opt.label}</span>
            </a>
          );
        })}
      </div>

      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        style={{
          background: 'linear-gradient(135deg, #1DD8FF, #AF81F3)',
          transform: open ? 'rotate(90deg) scale(1.1)' : '',
        }}
        aria-label="Szybki kontakt"
      >
        {open ? (
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
        ) : (
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
        )}
      </button>
    </div>
  );
}
