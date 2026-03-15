'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#projects', label: 'Projects' },
    { href: '#why-us', label: 'Why Us' },
    { href: '#investors', label: 'Investors' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 pt-[var(--safe-top)] ${
        scrolled ? 'glass shadow-glass py-3' : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 flex items-center justify-between min-w-0">
        <Link href="/" className="flex items-center gap-1.5 min-w-0">
          <span className="font-display text-xl min-[380px]:text-2xl font-semibold text-luxury-navy truncate">
            Maa Real Estate
          </span>
          <span className="hidden sm:inline text-luxury-gold font-body text-sm font-medium shrink-0">
            Consultant
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-luxury-navy/80 hover:text-luxury-gold font-medium text-sm transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#lead-form"
            className="inline-flex items-center px-5 py-2.5 bg-luxury-navy text-white rounded-full text-sm font-medium hover:bg-luxury-navy-light transition-colors"
          >
            Get Property List
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="lg:hidden p-3 -mr-2 text-luxury-navy min-h-[44px] min-w-[44px] flex items-center justify-center touch-manipulation"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-luxury-gold/20"
          >
            <nav className="flex flex-col gap-1 px-4 py-6 pb-[max(1.5rem,var(--safe-bottom))]">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-luxury-navy font-medium py-3 min-h-[44px] flex items-center touch-manipulation"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="#lead-form"
                className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 mt-2 bg-luxury-navy text-white rounded-full font-medium touch-manipulation"
                onClick={() => setMobileOpen(false)}
              >
                Get Property List
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
