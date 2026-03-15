'use client';

import { motion } from 'framer-motion';

const TREND_DATA = [
  { year: '2020', index: 85, label: '85' },
  { year: '2021', index: 88, label: '88' },
  { year: '2022', index: 92, label: '92' },
  { year: '2023', index: 97, label: '97' },
  { year: '2024', index: 100, label: '100' },
];

export default function InvestorSection() {
  return (
    <section id="investors" aria-labelledby="investors-heading" className="py-12 sm:py-16 md:py-20 lg:py-28 bg-luxury-navy text-white">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 min-w-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="text-luxury-gold font-body text-xs sm:text-sm uppercase tracking-widest mb-2">
            For Investors
          </p>
          <h2 id="investors-heading" className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold">
            Mumbai Luxury — ROI Focus
          </h2>
          <p className="mt-3 sm:mt-4 text-white/80 max-w-2xl mx-auto text-sm sm:text-base px-1">
            Prime locations, limited supply, and institutional-grade builders. Data-driven advisory for your portfolio.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-xl sm:rounded-2xl glass border border-white/10 p-4 sm:p-6 lg:p-8 min-w-0"
          >
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-luxury-gold-light mb-2">
              Mumbai Luxury Price Trend
            </h3>
            <p className="text-white/70 text-xs sm:text-sm mb-4 sm:mb-6">
              Index (2020 = base). Prime residential segment.
            </p>
            <div className="flex items-end justify-between gap-1 sm:gap-2 md:gap-3 h-36 sm:h-44 md:h-48">
              {TREND_DATA.map((d) => (
                <div key={d.year} className="flex-1 min-w-0 flex flex-col items-center gap-1 sm:gap-2">
                  <div className="w-full flex flex-col justify-end h-28 sm:h-36 md:h-40 rounded-t overflow-hidden bg-white/5">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${d.index}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="w-full rounded-t bg-luxury-gold/90"
                      style={{ minHeight: 4 }}
                    />
                  </div>
                  <span className="text-white/90 text-xs sm:text-sm font-medium">{d.year}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6"
          >
            <div className="rounded-xl sm:rounded-2xl glass border border-white/10 p-4 sm:p-6">
              <h4 className="font-display text-lg sm:text-xl font-semibold text-luxury-gold-light mb-2">
                Rental Yield Insights
              </h4>
              <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
                Prime Mumbai (Malad, Andheri, Goregaon) typically delivers 3–4% gross rental yield with strong capital appreciation. Ready-to-move inventory offers immediate cash flow; under-construction offers better entry pricing.
              </p>
            </div>
            <div className="rounded-xl sm:rounded-2xl glass border border-white/10 p-4 sm:p-6">
              <h4 className="font-display text-lg sm:text-xl font-semibold text-luxury-gold-light mb-2">
                Investor Advantage
              </h4>
              <ul className="text-white/80 text-xs sm:text-sm space-y-2">
                <li>• Direct builder pricing — no brokerage on primary sales</li>
                <li>• Early-bird allotments in new launches</li>
                <li>• Portfolio diversification across projects</li>
                <li>• NRI-friendly documentation support</li>
              </ul>
            </div>
            <a
              href="#lead-form"
              className="inline-flex items-center min-h-[48px] px-6 py-3 bg-luxury-gold text-luxury-navy rounded-full font-semibold hover:bg-luxury-gold-light transition-colors touch-manipulation"
            >
              Get Investor Brief
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
