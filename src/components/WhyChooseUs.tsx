'use client';

import { motion } from 'framer-motion';

const POINTS = [
  {
    title: 'MAHA RERA Certified',
    description: 'Fully compliant consultant. Your investment is protected under RERA guidelines.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: '15+ Years Market Experience',
    description: 'Deep understanding of Mumbai luxury segment and builder relationships.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Direct Builder Inventory',
    description: 'Access to exclusive units and best prices—no middlemen.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: 'Investment Advisory',
    description: 'ROI-focused guidance for investors. Rental yield and appreciation insights.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" aria-labelledby="why-us-heading" className="py-12 sm:py-16 md:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 min-w-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <p className="text-luxury-gold font-body text-xs sm:text-sm uppercase tracking-widest mb-2">
            Why Maa Real Estate
          </p>
          <h2 id="why-us-heading" className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-luxury-navy">
            Why Choose Us
          </h2>
          <p className="mt-3 sm:mt-4 text-luxury-navy/70 max-w-2xl mx-auto text-sm sm:text-base px-1">
            Authority, transparency, and outcomes for elite buyers and investors.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8">
          {POINTS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl sm:rounded-2xl glass p-6 sm:p-8 shadow-glass hover:shadow-glass-hover transition-shadow text-center min-w-0"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-luxury-gold/10 text-luxury-gold-dark mb-4 sm:mb-5">
                {item.icon}
              </div>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-luxury-navy mb-2 sm:mb-3">
                {item.title}
              </h3>
              <p className="text-luxury-navy/70 text-xs sm:text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
