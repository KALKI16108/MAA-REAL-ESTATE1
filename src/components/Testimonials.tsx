'use client';

import { motion } from 'framer-motion';

const TESTIMONIALS = [
  {
    quote: 'Suresh helped us secure a 4 BHK in Lodha Luxuria at a price that was better than what we were quoted elsewhere. Professional, no pressure, and very clear on documentation.',
    name: 'Rajesh K.',
    role: 'Business Owner',
    location: 'Mumbai',
  },
  {
    quote: 'We were looking for investment-grade property. Got access to early allotment in a premium project and solid advice on rental yield. Highly recommend for serious investors.',
    name: 'Priya & Amit M.',
    role: 'NRI Investors',
    location: 'Dubai',
  },
  {
    quote: 'From first call to registration, the process was smooth. MAHA RERA compliance was clearly explained. We moved in within 4 months of booking.',
    name: 'Vikram S.',
    role: 'End User',
    location: 'Malad East',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="py-12 sm:py-16 md:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 min-w-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="text-luxury-gold font-body text-xs sm:text-sm uppercase tracking-widest mb-2">
            Client Stories
          </p>
          <h2 id="testimonials-heading" className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-luxury-navy">
            What Our Clients Say
          </h2>
          <p className="mt-3 sm:mt-4 text-luxury-navy/70 max-w-2xl mx-auto text-sm sm:text-base px-1">
            High-trust relationships with elite buyers and investors.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl sm:rounded-2xl glass p-5 sm:p-6 md:p-8 shadow-glass min-w-0"
            >
              <p className="text-luxury-navy/90 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">&ldquo;{t.quote}&rdquo;</p>
              <footer>
                <p className="font-semibold text-luxury-navy text-sm sm:text-base">{t.name}</p>
                <p className="text-xs sm:text-sm text-luxury-navy/60">{t.role} · {t.location}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
