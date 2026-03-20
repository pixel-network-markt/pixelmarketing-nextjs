'use client';

import { useState } from 'react';

interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className={`faq-item ${openIndex === i ? 'faq-open' : ''}`}>
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="faq-trigger"
          >
            <span>{item.question}</span>
            <svg className="w-5 h-5 faq-chevron transition-transform duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className="faq-content">
            <p>{item.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
