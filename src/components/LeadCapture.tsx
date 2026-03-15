'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const LOCATIONS = ['Malad East', 'Andheri', 'Goregaon', 'Kandivali', 'Powai', 'Other'];
const PROPERTY_TYPES = ['3 BHK', '4 BHK', 'Penthouse', 'Villa', 'Investment'];
const TIMELINES = ['Immediate', '3–6 months', '6–12 months', 'Exploring'];

export default function LeadCapture() {
  const [budget, setBudget] = useState('');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [timeline, setTimeline] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // CRM integration: send to your backend or form service
    setSubmitted(true);
  };

  return (
    <section id="lead-form" aria-labelledby="lead-form-heading" className="py-12 sm:py-16 md:py-20 lg:py-28 bg-gradient-luxury">
      <div className="max-w-4xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 min-w-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <p className="text-luxury-gold font-body text-xs sm:text-sm uppercase tracking-widest mb-2">
            Exclusive Access
          </p>
          <h2 id="lead-form-heading" className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-luxury-navy">
            Get Your Property List
          </h2>
          <p className="mt-3 sm:mt-4 text-luxury-navy/70 text-sm sm:text-base px-1">
            Share your preferences. We’ll send a curated list and connect over WhatsApp.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-xl sm:rounded-2xl glass p-6 sm:p-8 md:p-10 text-center shadow-glass"
          >
            <h3 className="font-display text-2xl font-semibold text-luxury-navy mb-2">
              Thank you
            </h3>
            <p className="text-luxury-navy/70 mb-6">
              We’ll review your requirements and send a personalised list. You can also reach us on WhatsApp for instant connect.
            </p>
            <a
              href="https://wa.me/919876543210?text=Hi%2C%20I%20submitted%20the%20form%20on%20Maa%20Real%20Estate%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="rounded-xl sm:rounded-2xl glass p-4 sm:p-6 md:p-8 lg:p-10 shadow-glass space-y-4 sm:space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="min-w-0">
                <label htmlFor="name" className="block text-sm font-medium text-luxury-navy mb-2">
                  Name *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-luxury-gold/30 bg-white/80 text-luxury-navy placeholder-luxury-navy/50 focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold text-base touch-manipulation"
                  placeholder="Your name"
                />
              </div>
              <div className="min-w-0">
                <label htmlFor="phone" className="block text-sm font-medium text-luxury-navy mb-2">
                  Phone / WhatsApp *
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-luxury-gold/30 bg-white/80 text-luxury-navy placeholder-luxury-navy/50 focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold text-base touch-manipulation"
                  placeholder="+91"
                />
              </div>
            </div>

            <div className="min-w-0">
              <label className="block text-sm font-medium text-luxury-navy mb-2">
                Budget (₹)
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-luxury-gold/30 bg-white/80 text-luxury-navy focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold text-base touch-manipulation"
              >
                <option value="">Select budget range</option>
                <option value="2-3">₹2 – 3 Crore</option>
                <option value="3-4">₹3 – 4 Crore</option>
                <option value="4-5">₹4 – 5 Crore</option>
                <option value="5+">₹5+ Crore</option>
              </select>
            </div>

            <div className="min-w-0">
              <label className="block text-sm font-medium text-luxury-navy mb-2">
                Preferred Location
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-luxury-gold/30 bg-white/80 text-luxury-navy focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold text-base touch-manipulation"
              >
                <option value="">Select location</option>
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="min-w-0">
                <label className="block text-sm font-medium text-luxury-navy mb-2">
                  Property Type
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-luxury-gold/30 bg-white/80 text-luxury-navy focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold text-base touch-manipulation"
                >
                  <option value="">Select type</option>
                  {PROPERTY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="min-w-0">
                <label className="block text-sm font-medium text-luxury-navy mb-2">
                  Timeline
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl border border-luxury-gold/30 bg-white/80 text-luxury-navy focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold text-base touch-manipulation"
                >
                  <option value="">Select timeline</option>
                  {TIMELINES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
              <button
                type="submit"
                className="w-full sm:flex-1 min-h-[48px] px-6 py-4 bg-luxury-navy text-white rounded-xl font-semibold hover:bg-luxury-navy-light transition-colors touch-manipulation"
              >
                Get Exclusive List
              </button>
              <a
                href="https://wa.me/919876543210?text=Hi%2C%20I'm%20interested%20in%20luxury%20properties%20in%20Mumbai%20(2-5%20Cr)."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-4 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors touch-manipulation"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Instant Connect
              </a>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
}
