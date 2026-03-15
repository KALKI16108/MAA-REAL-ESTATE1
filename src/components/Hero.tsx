'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section aria-label="Hero - Luxury properties in Mumbai" className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-luxury-navy/30" />

      <div className="relative z-10 max-w-5xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 text-center pt-20 sm:pt-24 pb-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-luxury-gold-light font-body text-xs sm:text-sm uppercase tracking-[0.15em] sm:tracking-[0.2em] mb-3 sm:mb-4"
        >
          Trusted MAHA RERA Registered Consultant
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-tight"
        >
          Luxury Properties in Mumbai
          <br />
          <span className="text-luxury-gold-light">for Elite Buyers</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-body px-1"
        >
          Curated residential inventory ₹2–5 Crore. Direct builder access. Investment advisory for high-net-worth clients.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center"
        >
          <a
            href="#lead-form"
            className="inline-flex items-center justify-center min-h-[48px] px-6 sm:px-8 py-3.5 sm:py-4 bg-luxury-gold text-luxury-navy rounded-full font-semibold hover:bg-luxury-gold-light transition-colors shadow-luxury touch-manipulation text-sm sm:text-base"
          >
            Get Exclusive Property List
          </a>
          <a
            href="#projects"
            className="inline-flex items-center justify-center min-h-[48px] px-6 sm:px-8 py-3.5 sm:py-4 glass text-white rounded-full font-medium border border-white/30 hover:bg-white/10 transition-colors touch-manipulation text-sm sm:text-base"
          >
            View Featured Projects
          </a>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 sm:mt-8 text-white/70 text-xs sm:text-sm"
        >
          Limited inventory • Malad East & prime Mumbai locations
        </motion.p>
      </div>

      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2" style={{ paddingBottom: 'var(--safe-bottom)' }}>
        <motion.a
          href="#projects"
          aria-label="Scroll to projects"
          className="block w-10 h-10 rounded-full border-2 border-white/50 flex items-center justify-center text-white/70 hover:border-luxury-gold hover:text-luxury-gold transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.a>
      </div>
    </section>
  );
}
