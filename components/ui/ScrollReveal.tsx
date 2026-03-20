'use client';

import { useEffect, useRef } from 'react';

export default function ScrollReveal({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Small delay to let Lenis initialize and page layout settle
    const timer = setTimeout(() => {
      if (!containerRef.current) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;

              // Staggered children animation
              const staggerChildren = el.querySelectorAll('.stagger-item');
              if (staggerChildren.length > 0) {
                staggerChildren.forEach((child, idx) => {
                  const childEl = child as HTMLElement;
                  childEl.style.transitionDelay = `${idx * 100}ms`;
                  childEl.classList.add('reveal-visible');
                });
              }

              el.classList.add('reveal-visible');
              observer.unobserve(el);
            }
          });
        },
        { threshold: 0.05, rootMargin: '50px 0px -20px 0px' }
      );

      const sections = containerRef.current!.querySelectorAll('section');
      sections.forEach((el) => {
        // Don't hide sections that are already in viewport
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          // Already visible — show immediately, no animation
          el.classList.add('reveal-visible');
          return;
        }

        if (!el.classList.contains('reveal-up') &&
            !el.classList.contains('reveal-left') &&
            !el.classList.contains('reveal-right') &&
            !el.classList.contains('reveal-scale')) {
          el.classList.add('reveal-up');
        }
        el.classList.add('reveal-hidden');
        observer.observe(el);
      });

      // Cards — stagger effect
      const cards = containerRef.current!.querySelectorAll('.service-card');
      cards.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('reveal-visible');
          return;
        }
        el.classList.add('reveal-hidden', 'reveal-up');
        observer.observe(el);
      });

      // Grids — observe grid containers for staggered children
      const grids = containerRef.current!.querySelectorAll('[class*="grid-cols"]');
      grids.forEach((grid) => {
        const gridRect = grid.getBoundingClientRect();
        const isVisible = gridRect.top < window.innerHeight && gridRect.bottom > 0;

        const gridChildren = grid.children;
        for (let i = 0; i < gridChildren.length; i++) {
          const child = gridChildren[i] as HTMLElement;
          if (child.classList.contains('reveal-hidden') || child.classList.contains('reveal-visible')) continue;

          if (isVisible) {
            child.classList.add('reveal-visible');
          } else {
            child.classList.add('stagger-item', 'reveal-hidden', 'reveal-up');
          }
        }

        if (!isVisible) {
          observer.observe(grid as Element);
        }
      });

      return () => observer.disconnect();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
