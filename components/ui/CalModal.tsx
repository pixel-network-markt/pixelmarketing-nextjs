'use client';

import { useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';

const CAL_LINK = 'pawel-pixelmarketing/spotkanie-1-1';

interface CalModalProps {
  /** Text on the trigger button */
  label?: string;
  /** CSS class for the trigger button */
  className?: string;
  /** Optional children to render as trigger instead of default button */
  children?: React.ReactNode;
}

export default function CalModal({
  label = 'Zarezerwuj konsultację',
  className = 'btn-outline',
  children,
}: CalModalProps) {
  const [open, setOpen] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
    if (typeof window !== 'undefined' && (window as any)._lenis) {
      (window as any)._lenis.start();
    }
  }, []);

  // Load Cal.com embed script on first open
  useEffect(() => {
    if (!open || scriptLoaded) return;
    if ((window as any).Cal) {
      setScriptLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://app.cal.com/embed/embed.js';
    script.async = true;
    script.onload = () => setScriptLoaded(true);
    document.head.appendChild(script);
  }, [open, scriptLoaded]);

  // Initialize Cal inline widget once script + modal are ready
  useEffect(() => {
    if (!open || !scriptLoaded) return;

    const Cal = (window as any).Cal;
    if (!Cal) return;

    // Small delay to ensure DOM element exists
    const timer = setTimeout(() => {
      Cal('init', 'modal-spotkanie', { origin: 'https://app.cal.com' });
      Cal.ns['modal-spotkanie']('inline', {
        elementOrSelector: '#cal-modal-embed',
        config: { layout: 'month_view', useSlotsViewOnSmallScreen: 'true', theme: 'light' },
        calLink: CAL_LINK,
      });
      Cal.ns['modal-spotkanie']('ui', {
        theme: 'light',
        hideEventTypeDetails: false,
        layout: 'month_view',
      });
    }, 100);

    return () => clearTimeout(timer);
  }, [open, scriptLoaded]);

  // Escape to close
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, close]);

  // Expose global function so other buttons can trigger it
  useEffect(() => {
    (window as any)._openCalModal = () => {
      setOpen(true);
      if (typeof window !== 'undefined' && (window as any)._lenis) {
        (window as any)._lenis.stop();
      }
    };
  }, []);

  return (
    <>
      {children ? (
        <span
          onClick={() => {
            setOpen(true);
            if (typeof window !== 'undefined' && (window as any)._lenis) {
              (window as any)._lenis.stop();
            }
          }}
          className="cursor-pointer"
        >
          {children}
        </span>
      ) : (
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            if (typeof window !== 'undefined' && (window as any)._lenis) {
              (window as any)._lenis.stop();
            }
          }}
          className={className}
        >
          {label}
        </button>
      )}

      {open && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
            onClick={close}
          />

          {/* Modal */}
          <div className="relative z-10 w-full max-w-3xl max-h-[90vh] animate-scale-in">
            {/* Close button */}
            <button
              onClick={close}
              className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors z-20"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl" style={{ minHeight: 500, maxHeight: '85vh', overflowY: 'auto' }}>
              <div id="cal-modal-embed" style={{ width: '100%', minHeight: 500 }} />
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
