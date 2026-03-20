'use client';

import { useEffect, useRef, useState } from 'react';

interface TypewriterTextProps {
  paragraphs: string[];
  speed?: number;
  className?: string;
}

export default function TypewriterText({ paragraphs, speed = 25, className = '' }: TypewriterTextProps) {
  const [revealedChars, setRevealedChars] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const totalChars = paragraphs.reduce((sum, p) => sum + p.length, 0);

  // Start on scroll into view
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  // Typewriter reveal effect
  useEffect(() => {
    if (!started || revealedChars >= totalChars) return;
    const timer = setTimeout(() => setRevealedChars((c) => c + 1), speed);
    return () => clearTimeout(timer);
  }, [started, revealedChars, totalChars, speed]);

  // Calculate which paragraph & char we're at
  let charsLeft = revealedChars;
  const paragraphRevealed: number[] = [];
  for (const p of paragraphs) {
    const revealed = Math.min(charsLeft, p.length);
    paragraphRevealed.push(revealed);
    charsLeft -= revealed;
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Invisible full text — reserves layout space (zero CLS) */}
      <div aria-hidden="true" className="invisible">
        {paragraphs.map((text, idx) => (
          <p key={idx} className="mb-4">{text}</p>
        ))}
      </div>
      {/* Visible overlay — typewriter reveal */}
      <div className="absolute inset-0">
        {paragraphs.map((text, idx) => {
          const revealed = started ? paragraphRevealed[idx] : 0;
          const showCursor = started && revealed < text.length && revealed > 0;
          const isActive = revealed > 0;

          if (!isActive && idx > 0) {
            return <p key={idx} className="mb-4">&nbsp;</p>;
          }

          return (
            <p key={idx} className="mb-4">
              <span>{text.slice(0, revealed)}</span>
              {showCursor && (
                <span className="inline-block w-[2px] h-[1em] bg-brand-cyan ml-0.5 animate-pulse align-text-bottom" />
              )}
            </p>
          );
        })}
      </div>
    </div>
  );
}
