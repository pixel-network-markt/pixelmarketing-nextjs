'use client';

import { useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';

const WISTIA_MEDIA_ID = 'g541l2a00s';

export default function VideoModal() {
  const [open, setOpen] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
    if (typeof window !== 'undefined' && (window as any)._lenis) {
      (window as any)._lenis.start();
    }
    const w = (window as any).Wistia;
    if (w?.api) {
      const video = w.api(WISTIA_MEDIA_ID);
      if (video) video.pause();
    }
  }, []);

  // Load Wistia script on first open
  useEffect(() => {
    if (!open || scriptLoaded) return;
    if (document.querySelector('script[src*="wistia.com/assets/external/E-v1.js"]')) {
      setScriptLoaded(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://fast.wistia.com/assets/external/E-v1.js';
    script.async = true;
    script.onload = () => setScriptLoaded(true);
    document.head.appendChild(script);
  }, [open, scriptLoaded]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, close]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          if (typeof window !== 'undefined' && (window as any)._lenis) {
            (window as any)._lenis.stop();
          }
        }}
        className="btn-outline !border-white/30 !text-white hover:!border-brand-cyan inline-flex items-center gap-2"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
        </svg>
        Obejrzyj jak działam
      </button>

      {open && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[200] flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fade-in"
            onClick={close}
          />
          <div className="relative z-10 w-full max-w-4xl mx-4 animate-scale-in">
            <button
              onClick={close}
              className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-black aspect-video">
              <div className="wistia_responsive_padding" style={{ padding: '56.25% 0 0 0', position: 'relative' }}>
                <div className="wistia_responsive_wrapper" style={{ height: '100%', left: 0, position: 'absolute', top: 0, width: '100%' }}>
                  <div
                    className={`wistia_embed wistia_async_${WISTIA_MEDIA_ID} seo=true videoFoam=true`}
                    style={{ height: '100%', position: 'relative', width: '100%' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
