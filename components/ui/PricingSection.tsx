'use client';

import { useState, useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';

interface PricingCard {
  tier: string;
  name: string;
  price: string;
  features: string[];
  popular?: boolean;
  elite?: boolean;
  detailsItems?: string[];
}

interface PricingGroup {
  key: string;
  cards: PricingCard[];
}

export default function PricingSection({ groups }: { groups: PricingGroup[] }) {
  const t = useTranslations('pricing');
  const [activeFilter, setActiveFilter] = useState(groups[0]?.key || 'strony');
  const sectionRef = useRef<HTMLElement>(null);

  function triggerNeonChecks(container: HTMLElement) {
    const checks = container.querySelectorAll('.neon-check');
    checks.forEach((c) => c.classList.remove('neon-visible'));
    setTimeout(() => checks.forEach((c) => c.classList.add('neon-visible')), 100);
  }

  useEffect(() => {
    if (!sectionRef.current) return;
    const activeGroup = sectionRef.current.querySelector('.pricing-group.active');
    if (activeGroup) triggerNeonChecks(activeGroup as HTMLElement);
  }, [activeFilter]);

  const filterKeys = groups.map((g) => g.key);

  return (
    <section id="pricing" ref={sectionRef} className="py-20 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-brand-cyan uppercase tracking-wider mb-3">{t('subtitle')}</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-dark">
            {t('title')} <span className="gradient-text">{t('title_highlight')}</span>
          </h2>
          <p className="mt-4 text-brand-gray max-w-2xl mx-auto">{t('description')}</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filterKeys.map((key) => (
            <button
              key={key}
              className={`pricing-filter ${activeFilter === key ? 'active' : ''}`}
              onClick={() => setActiveFilter(key)}
            >
              {t(`filters.${key}`)}
            </button>
          ))}
        </div>

        {/* Groups */}
        {groups.map((group) => (
          <div
            key={group.key}
            className={`pricing-group ${activeFilter === group.key ? 'active' : ''}`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {group.cards.map((card, i) => (
                <div key={i} className={`pricing-card ${card.popular ? 'pricing-card-popular' : ''} ${card.elite ? 'pricing-card-elite' : ''}`}>
                  {card.popular && <div className="pricing-badge">{t('recommended')}</div>}
                  <div className="pricing-card-header">
                    <p className={`pricing-tier ${card.elite ? 'pricing-tier-elite' : ''}`}>{card.tier}</p>
                    <h3 className="text-lg font-heading font-bold text-brand-dark mt-1">{card.name}</h3>
                    <p className="pricing-price">{card.price}</p>
                  </div>
                  <ul className="pricing-features neon-checklist">
                    {card.features.map((feat, j) => (
                      <li key={j}>
                        <span className="neon-check" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/kontakt"
                    className={`pricing-cta ${card.popular ? 'pricing-cta-popular' : ''} ${card.elite ? 'pricing-cta-elite' : ''}`}
                  >
                    {t('choose')}
                  </a>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
