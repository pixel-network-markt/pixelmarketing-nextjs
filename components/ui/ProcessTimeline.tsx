'use client';

import { useEffect, useRef, useState } from 'react';

interface Step {
  number: string;
  title: string;
  desc: string;
  badge: string;
  badgeColor: 'cyan' | 'purple';
  desktopLabel: string;
  side: 'left' | 'right';
}

const steps: Step[] = [
  {
    number: '01',
    title: 'Bezpłatna rozmowa',
    desc: 'Poznaję Twój biznes, cele i potrzeby. Doradzam najlepsze rozwiązanie — bez zobowiązań. Rozmowa trwa 15-30 minut.',
    badge: '15-30 min',
    badgeColor: 'cyan',
    desktopLabel: 'Krok pierwszy',
    side: 'left',
  },
  {
    number: '02',
    title: 'Oferta i umowa',
    desc: 'Przedstawiam ofertę dopasowaną do Twoich potrzeb z dokładnym zakresem prac. Po akceptacji podpisujemy umowę z zadatkiem 30% i ruszamy.',
    badge: '24h na wycenę',
    badgeColor: 'purple',
    desktopLabel: 'Krok drugi',
    side: 'right',
  },
  {
    number: '03',
    title: 'Projektowanie i realizacja',
    desc: 'Tworzę projekt graficzny, koduję stronę i konfiguruję wszystkie integracje. Dostajesz regularne statusy postępu prac.',
    badge: '7-21 dni roboczych',
    badgeColor: 'cyan',
    desktopLabel: 'Krok trzeci',
    side: 'left',
  },
  {
    number: '04',
    title: 'Poprawki i feedback',
    desc: 'Pokazuję wersję testową. Masz rundę poprawek w cenie — każdy detal musi być idealny. Dopracowujemy razem.',
    badge: '1-2 rundy poprawek',
    badgeColor: 'purple',
    desktopLabel: 'Krok czwarty',
    side: 'right',
  },
  {
    number: '05',
    title: 'Publikacja i szkolenie',
    desc: 'Strona ląduje na serwerze, konfiguruję analitykę i SEO. Dostajesz szkolenie z obsługi + gwarancję. Finalna płatność po odbiorze.',
    badge: 'Gotowe!',
    badgeColor: 'cyan',
    desktopLabel: 'Krok piąty',
    side: 'left',
  },
];

export default function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(-1);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    const stepEls = container.querySelectorAll<HTMLElement>('[data-step]');

    const handleScroll = () => {
      const containerRect = container.getBoundingClientRect();
      const viewportH = window.innerHeight;

      // Calculate line progress based on container scroll position
      const containerTop = containerRect.top;
      const containerHeight = containerRect.height;
      const scrollStart = viewportH * 0.7;
      const scrollEnd = viewportH * 0.3;

      const rawProgress = (scrollStart - containerTop) / (containerHeight + scrollStart - scrollEnd);
      const progress = Math.max(0, Math.min(1, rawProgress));
      setLineProgress(progress);

      // Determine active steps
      let newActive = -1;
      stepEls.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        const triggerPoint = viewportH * 0.65;
        if (rect.top < triggerPoint) {
          newActive = idx;
        }
      });
      setActiveStep(newActive);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Background line (gray/dim) */}
      <div className="absolute left-8 lg:left-1/2 lg:-translate-x-px top-0 bottom-0 w-[2px] bg-white/10" />

      {/* Animated progress line */}
      <div
        ref={lineRef}
        className="absolute left-8 lg:left-1/2 lg:-translate-x-px top-0 w-[2px] transition-[height] duration-100 ease-out"
        style={{
          height: `${lineProgress * 100}%`,
          background: 'linear-gradient(180deg, #1DD8FF, #AF81F3)',
          boxShadow: '0 0 12px rgba(29, 216, 255, 0.4)',
        }}
      />

      {steps.map((step, idx) => {
        const isActive = idx <= activeStep;
        const isLast = idx === steps.length - 1;
        const isCyan = step.badgeColor === 'cyan';

        const card = (
          <div className={`process-card transition-all duration-500 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-40 translate-y-2'}`}>
            <h3 className="text-lg font-heading font-bold text-white mb-2">{step.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
            <span className={`inline-block mt-3 text-xs font-medium px-3 py-1 rounded-full transition-colors duration-500 ${
              isActive
                ? isCyan
                  ? 'text-brand-cyan bg-brand-cyan/10'
                  : 'text-brand-purple bg-brand-purple/10'
                : 'text-gray-500 bg-white/5'
            }`}>
              {step.badge}
            </span>
          </div>
        );

        // Circle styles
        const circleBase = 'relative z-10 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500';
        let circleStyle: string;
        let numberStyle: string;

        if (isLast && isActive) {
          circleStyle = `${circleBase} bg-gradient-to-br from-brand-cyan to-brand-purple shadow-[0_0_30px_rgba(29,216,255,0.5)]`;
          numberStyle = 'text-white font-heading font-bold text-xl';
        } else if (isActive) {
          circleStyle = `${circleBase} bg-[#0a0a10] border-2 ${isCyan ? 'border-brand-cyan shadow-[0_0_24px_rgba(29,216,255,0.4)]' : 'border-brand-purple shadow-[0_0_24px_rgba(175,129,243,0.4)]'}`;
          numberStyle = `${isCyan ? 'text-brand-cyan' : 'text-brand-purple'} font-heading font-bold text-xl`;
        } else {
          circleStyle = `${circleBase} bg-[#0a0a10] border-2 border-white/20 shadow-none`;
          numberStyle = 'text-gray-600 font-heading font-bold text-xl';
        }

        return (
          <div
            key={idx}
            data-step={idx}
            className={`process-step relative flex items-start gap-6 lg:gap-12 ${isLast ? '' : 'mb-12 lg:mb-16'}`}
          >
            {/* Desktop left side */}
            <div className="lg:w-1/2 lg:text-right lg:pr-12 hidden lg:block">
              {step.side === 'left' ? card : (
                <span className={`text-xs font-medium uppercase tracking-wider transition-colors duration-500 ${isActive ? 'text-gray-400' : 'text-gray-600'}`}>
                  {step.desktopLabel}
                </span>
              )}
            </div>

            {/* Circle */}
            <div className={circleStyle}>
              <span className={numberStyle}>{step.number}</span>
            </div>

            {/* Desktop right + Mobile */}
            <div className="lg:w-1/2 lg:pl-12 flex-1 lg:flex-none">
              <div className="lg:hidden">{card}</div>
              <div className="hidden lg:block">
                {step.side === 'right' ? card : (
                  <span className={`text-xs font-medium uppercase tracking-wider transition-colors duration-500 ${isActive ? 'text-gray-400' : 'text-gray-600'}`}>
                    {step.desktopLabel}
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
