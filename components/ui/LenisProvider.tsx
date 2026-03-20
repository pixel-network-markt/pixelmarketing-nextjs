'use client';

import { useEffect, useRef } from 'react';

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // On mobile/touch devices — skip Lenis, use native scroll
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice && window.innerWidth < 1024) {
      return;
    }

    const script = document.createElement('script');
    script.src = '/js/lenis.min.js';
    script.onload = () => {
      if (typeof (window as any).Lenis === 'undefined') return;

      const lenis = new (window as any).Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        infinite: false,
      });
      lenisRef.current = lenis;
      (window as any)._lenis = lenis;

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      // Recalculate dimensions after layout settles
      setTimeout(() => lenis.resize(), 500);
    };
    document.head.appendChild(script);

    return () => {
      if (lenisRef.current) lenisRef.current.destroy();
    };
  }, []);

  return <>{children}</>;
}
