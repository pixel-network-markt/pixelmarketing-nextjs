'use client';

import { useState, useRef, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import Image from 'next/image';

export default function Header() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const megaMenuTimeout = useRef<NodeJS.Timeout | null>(null);

  const isActive = (path: string) => pathname === path;
  const isServicePage = pathname.startsWith('/uslugi');

  function openMegaMenu() {
    if (megaMenuTimeout.current) clearTimeout(megaMenuTimeout.current);
    setMegaMenuOpen(true);
  }

  function closeMegaMenu() {
    megaMenuTimeout.current = setTimeout(() => setMegaMenuOpen(false), 150);
  }

  function handleDarkMode(checked: boolean) {
    document.documentElement.classList.toggle('dark', checked);
    localStorage.setItem('theme', checked ? 'dark' : 'light');
  }

  function switchLocale(newLocale: string) {
    router.replace(pathname, { locale: newLocale as 'pl' | 'en' | 'de' });
  }

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const services = [
    { href: '/uslugi/strony-internetowe', key: 'websites', icon: 'monitor' },
    { href: '/uslugi/sklepy-ecommerce', key: 'ecommerce', icon: 'cart' },
    { href: '/uslugi/pozycjonowanie-seo', key: 'seo', icon: 'search' },
    { href: '/uslugi/kampanie-reklamowe', key: 'ads', icon: 'chart' },
    { href: '/uslugi/automatyzacje', key: 'automation', icon: 'bolt' },
    { href: '/uslugi/agenci-ai', key: 'ai', icon: 'bulb' },
  ];

  const serviceIcons: Record<string, React.ReactNode> = {
    monitor: <svg className="w-5 h-5 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
    cart: <svg className="w-5 h-5 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/></svg>,
    search: <svg className="w-5 h-5 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>,
    chart: <svg className="w-5 h-5 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"/></svg>,
    bolt: <svg className="w-5 h-5 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>,
    bulb: <svg className="w-5 h-5 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>,
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image src="/images/logo-dark.png" alt="Pixel Marketing" width={120} height={32} className="h-8 w-auto dark:hidden" />
            <Image src="/images/biale logo png.png" alt="Pixel Marketing" width={120} height={32} className="h-8 w-auto hidden dark:block" />
          </Link>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className={`nav-link pb-1 ${isActive('/') ? 'active' : ''}`}>{t('nav.home')}</Link>
            <Link href="/o-mnie" className={`nav-link pb-1 ${isActive('/o-mnie') ? 'active' : ''}`}>{t('nav.about')}</Link>

            {/* Services with mega menu */}
            <div
              onMouseEnter={openMegaMenu}
              onMouseLeave={closeMegaMenu}
            >
              <Link href="/uslugi" className={`nav-link pb-1 inline-flex items-center gap-1 ${isServicePage ? 'active' : ''}`}>
                {t('nav.services')}
                <svg className={`w-4 h-4 transition-transform duration-200 ${megaMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
              </Link>
            </div>

            <Link href="/case-study" className={`nav-link pb-1 ${isActive('/case-study') ? 'active' : ''}`}>{t('nav.case_study')}</Link>
            <Link href="/kontakt" className={`nav-link pb-1 ${isActive('/kontakt') ? 'active' : ''}`}>{t('nav.contact')}</Link>

            <a href="tel:+48537163074" className="inline-flex items-center gap-1.5 text-sm font-medium border border-brand-cyan/30 rounded-full px-4 py-1.5 text-brand-dark hover:border-brand-cyan hover:bg-brand-cyan/5 transition-all">
              <svg className="w-4 h-4 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              537 163 074
            </a>
            <Link href="/kontakt" className="btn-gradient text-sm !px-6 !py-3">Wyceń projekt</Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative w-10 h-10 flex items-center justify-center ${mobileMenuOpen ? 'hamburger-open' : ''}`}
            aria-label="Menu"
          >
            <div className="box-grid-icon">
              <div className="box-grid-box box1" />
              <div className="box-grid-box box2" />
              <div className="box-grid-box box3" />
            </div>
          </button>
        </div>
      </div>

      {/* Mega menu */}
      <div
        className={`mega-menu ${megaMenuOpen ? 'mega-menu-open' : ''}`}
        style={{ display: megaMenuOpen ? 'block' : 'none' }}
        onMouseEnter={openMegaMenu}
        onMouseLeave={closeMegaMenu}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 pt-2">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
            <div className="grid grid-cols-3 gap-4">
              {services.map((svc) => (
                <Link
                  key={svc.key}
                  href={svc.href}
                  className="mega-menu-card group flex items-start gap-3 p-3 rounded-xl hover:bg-brand-light transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center flex-shrink-0">
                    {serviceIcons[svc.icon]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-brand-dark group-hover:text-brand-cyan transition-colors">
                      {t(`services_menu.${svc.key}.title`)}
                    </p>
                    <p className="text-xs text-brand-gray mt-0.5">
                      {t(`services_menu.${svc.key}.desc`)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <Link href="/uslugi" className="text-sm text-brand-cyan hover:underline font-medium">
                {t('nav.allServices')}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu md:hidden bg-white border-t border-gray-100 ${mobileMenuOpen ? 'mobile-menu-open' : ''}`}>
        <div className="px-4 py-6 space-y-4">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="mobile-menu-item block text-lg font-medium text-brand-dark hover:text-brand-cyan transition-colors">{t('nav.home')}</Link>
          <Link href="/o-mnie" onClick={() => setMobileMenuOpen(false)} className="mobile-menu-item block text-lg font-medium text-brand-dark hover:text-brand-cyan transition-colors">{t('nav.about')}</Link>

          {/* Mobile services accordion */}
          <div className="mobile-menu-item">
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="flex items-center justify-between w-full text-lg font-medium text-brand-dark hover:text-brand-cyan transition-colors"
            >
              <span>{t('nav.services')}</span>
              <svg className={`w-5 h-5 transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
            </button>
            <div className={`mobile-submenu pl-4 mt-2 space-y-2 border-l-2 border-brand-cyan/20 ${mobileServicesOpen ? 'mobile-submenu-open' : ''}`}>
              {services.map((svc) => (
                <Link key={svc.key} href={svc.href} onClick={() => setMobileMenuOpen(false)} className="block text-sm text-brand-gray hover:text-brand-cyan transition-colors py-1">
                  {t(`services_menu.${svc.key}.title`)}
                </Link>
              ))}
              <Link href="/uslugi" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-brand-cyan font-medium hover:underline transition-colors py-1">
                {t('nav.allServices')}
              </Link>
            </div>
          </div>

          <Link href="/case-study" onClick={() => setMobileMenuOpen(false)} className="mobile-menu-item block text-lg font-medium text-brand-dark hover:text-brand-cyan transition-colors">{t('nav.case_study')}</Link>
          <Link href="/kontakt" onClick={() => setMobileMenuOpen(false)} className="mobile-menu-item block text-lg font-medium text-brand-dark hover:text-brand-cyan transition-colors">{t('nav.contact')}</Link>

          {/* Mobile social links */}
          <div className="mobile-menu-item flex items-center gap-3 pt-4 border-t border-gray-100">
            <a href="https://www.facebook.com/pixelmarketingwww/" target="_blank" rel="noopener" className="w-9 h-9 rounded-full bg-brand-light flex items-center justify-center hover:bg-brand-cyan/20 transition-colors" aria-label="Facebook">
              <svg className="w-4 h-4 text-brand-gray" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="https://www.instagram.com/pawel_od_marketingu/" target="_blank" rel="noopener" className="w-9 h-9 rounded-full bg-brand-light flex items-center justify-center hover:bg-brand-cyan/20 transition-colors" aria-label="Instagram">
              <svg className="w-4 h-4 text-brand-gray" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/pawe%C5%82-worwa-a43ab7248/" target="_blank" rel="noopener" className="w-9 h-9 rounded-full bg-brand-light flex items-center justify-center hover:bg-brand-cyan/20 transition-colors" aria-label="LinkedIn">
              <svg className="w-4 h-4 text-brand-gray" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="https://www.tiktok.com/@pixelmarketing_pawel" target="_blank" rel="noopener" className="w-9 h-9 rounded-full bg-brand-light flex items-center justify-center hover:bg-brand-cyan/20 transition-colors" aria-label="TikTok">
              <svg className="w-4 h-4 text-brand-gray" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
            </a>
          </div>

          <a href="tel:+48537163074" className="mobile-menu-item flex items-center gap-2 text-lg font-medium text-brand-dark hover:text-brand-cyan transition-colors">
            <svg className="w-5 h-5 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            537 163 074
          </a>
          <Link href="/kontakt" onClick={() => setMobileMenuOpen(false)} className="mobile-menu-item btn-gradient inline-block text-center text-sm !px-6 !py-3 mt-2">Wyceń projekt</Link>
        </div>
      </div>
    </nav>
  );
}
