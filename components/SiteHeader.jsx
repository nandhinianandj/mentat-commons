"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { t } from '../lib/i18n';

const NAV_ITEMS = [
  { href: '/', key: 'ui.nav.home' },
  { href: '/about', key: 'ui.nav.about' },
  { href: '/services', key: 'ui.nav.services' },
  { href: '/portfolio', key: 'ui.nav.portfolio' },
  { href: '/training', key: 'ui.nav.consulting' },
  { href: '/organizational-systems', key: 'ui.nav.org_systems' },
  { href: '/narrative', key: 'ui.nav.narrative' },
  { href: '/faq', key: 'ui.nav.faq' },
  { href: '/career', key: 'ui.nav.career' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <header className="border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-md sticky top-0 z-40">
      <div className="container py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Brand identity with optical mark alignment */}
          <Link
            href="/"
            className="group inline-flex flex-col rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <span className="text-lg font-bold text-slate-50 tracking-tight inline-flex items-center gap-2">
              <span
                className="w-2 h-2 bg-indigo-500 rounded-full inline-block shrink-0 transition-transform duration-200 group-hover:scale-125"
                aria-hidden="true"
              />
              <span>{t('ui.brand.name')}</span>
            </span>
            <span className="text-xs text-slate-400 font-medium pl-4">
              {t('ui.brand.tagline')}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                    active
                      ? 'text-indigo-400 bg-indigo-950/40'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/60'
                  }`}
                >
                  {t(item.key)}
                  {active && (
                    <span
                      className="absolute inset-x-3 -bottom-[17px] h-0.5 bg-indigo-500 rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t('ui.nav.menu_close') : t('ui.nav.menu_open')}
            className="lg:hidden p-2 rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 hover:text-white hover:border-slate-700 transition-colors active:scale-95"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden mt-4 pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-2 animate-fadeIn"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'text-indigo-400 bg-indigo-950/40 border border-indigo-900/60'
                      : 'text-slate-300 hover:text-white bg-slate-900/40 border border-slate-800/60'
                  }`}
                >
                  {t(item.key)}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
