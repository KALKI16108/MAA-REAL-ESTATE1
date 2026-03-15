'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutConsultant() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-12 sm:py-16 md:py-20 lg:py-28 bg-gradient-luxury">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 min-w-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[4/5] max-w-sm sm:max-w-md mx-auto lg:max-w-none w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-luxury min-w-0"
          >
            <Image
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80"
              alt="Suresh Banka - Maa Real Estate Consultant"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 50vw"
              priority
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="min-w-0"
          >
            <p className="text-luxury-gold font-body text-xs sm:text-sm uppercase tracking-widest mb-2">
              Your Consultant
            </p>
            <h2 id="about-heading" className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-luxury-navy mb-4 sm:mb-6">
              Suresh Banka
            </h2>
            <p className="text-luxury-navy/80 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">
              Founder, Maa Real Estate Consultant. Based in Malad East, Mumbai, with over 15 years in the city’s luxury residential segment. MAHA RERA registered, with direct relationships with leading builders and a focus on high-net-worth buyers and investors.
            </p>
            <p className="text-luxury-navy/80 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
              We offer end-to-end support: from shortlisting and site visits to documentation and post-sale assistance. No pressure, only clarity and outcomes.
            </p>

            <div className="rounded-xl sm:rounded-2xl glass p-4 sm:p-6 shadow-glass border border-luxury-gold/20">
              <h3 className="font-display text-base sm:text-lg font-semibold text-luxury-navy mb-2 sm:mb-3">
                Office — Credibility & Reach
              </h3>
              <p className="text-luxury-navy/80 text-xs sm:text-sm">
                <strong>Maa Real Estate Consultant</strong><br />
                Malad East, Mumbai<br />
                MAHA RERA Registered Consultant
              </p>
              <p className="mt-3 text-luxury-gold font-medium text-sm">
                Available for site visits across Mumbai
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
