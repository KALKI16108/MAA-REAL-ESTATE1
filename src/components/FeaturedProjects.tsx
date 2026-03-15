'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const PROJECTS = [
  {
    id: 1,
    title: 'Lodha Luxuria',
    location: 'Malad East, Mumbai',
    priceRange: '₹2.5 Cr – ₹4.2 Cr',
    builder: 'Lodha Group',
    status: 'Under Construction',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
  },
  {
    id: 2,
    title: 'Godrej Platinum',
    location: 'Andheri East, Mumbai',
    priceRange: '₹3.1 Cr – ₹5 Cr',
    builder: 'Godrej Properties',
    status: 'Ready to Move',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
  },
  {
    id: 3,
    title: 'Prestige Ocean View',
    location: 'Goregaon West, Mumbai',
    priceRange: '₹2.8 Cr – ₹4.5 Cr',
    builder: 'Prestige Group',
    status: 'Under Construction',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
  },
  {
    id: 4,
    title: 'Piramal Aranya',
    location: 'Malad East, Mumbai',
    priceRange: '₹2.2 Cr – ₹3.8 Cr',
    builder: 'Piramal Realty',
    status: 'Ready to Move',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
  },
  {
    id: 5,
    title: 'Raheja Residency',
    location: 'Kandivali East, Mumbai',
    priceRange: '₹2 Cr – ₹3.5 Cr',
    builder: 'K Raheja Corp',
    status: 'Under Construction',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
  },
  {
    id: 6,
    title: 'Hiranandani Parks',
    location: 'Powai, Mumbai',
    priceRange: '₹3.5 Cr – ₹5 Cr',
    builder: 'Hiranandani Group',
    status: 'Ready to Move',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
  },
];

const LOCATIONS = ['All', 'Malad East', 'Andheri East', 'Goregaon West', 'Kandivali East', 'Powai'];
const BUDGETS = ['All', '₹2–3 Cr', '₹3–4 Cr', '₹4–5 Cr'];
const STATUSES = ['All', 'Ready to Move', 'Under Construction'];

export default function FeaturedProjects() {
  const [location, setLocation] = useState('All');
  const [budget, setBudget] = useState('All');
  const [status, setStatus] = useState('All');

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const locMatch = location === 'All' || p.location.includes(location);
      const budgetMatch =
        budget === 'All' ||
        (budget === '₹2–3 Cr' && (p.priceRange.includes('2') || p.priceRange.includes('2.2') || p.priceRange.includes('2.5') || p.priceRange.includes('2.8'))) ||
        (budget === '₹3–4 Cr' && (p.priceRange.includes('3') || p.priceRange.includes('3.1') || p.priceRange.includes('3.5') || p.priceRange.includes('3.8'))) ||
        (budget === '₹4–5 Cr' && (p.priceRange.includes('4') || p.priceRange.includes('4.2') || p.priceRange.includes('4.5') || p.priceRange.includes('5')));
      const statusMatch = status === 'All' || p.status === status;
      return locMatch && budgetMatch && statusMatch;
    });
  }, [location, budget, status]);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-12 sm:py-16 md:py-20 lg:py-28 bg-gradient-luxury">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 min-w-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="text-luxury-gold font-body text-xs sm:text-sm uppercase tracking-widest mb-2">
            Curated Inventory
          </p>
          <h2 id="projects-heading" className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-luxury-navy">
            Featured Luxury Projects
          </h2>
          <p className="mt-3 sm:mt-4 text-luxury-navy/70 max-w-2xl mx-auto text-sm sm:text-base px-1">
            Direct builder inventory. Limited units available in each project.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12"
        >
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full min-[480px]:w-auto min-h-[44px] px-4 py-2.5 rounded-full border border-luxury-gold/30 bg-white/80 text-luxury-navy text-sm font-medium focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold touch-manipulation"
          >
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc === 'All' ? 'Location' : loc}
              </option>
            ))}
          </select>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full min-[480px]:w-auto min-h-[44px] px-4 py-2.5 rounded-full border border-luxury-gold/30 bg-white/80 text-luxury-navy text-sm font-medium focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold touch-manipulation"
          >
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b === 'All' ? 'Budget' : b}
              </option>
            ))}
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full min-[480px]:w-auto min-h-[44px] px-4 py-2.5 rounded-full border border-luxury-gold/30 bg-white/80 text-luxury-navy text-sm font-medium focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold touch-manipulation"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s === 'All' ? 'Status' : s}
              </option>
            ))}
          </select>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {filtered.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group rounded-xl sm:rounded-2xl overflow-hidden glass shadow-glass hover:shadow-glass-hover transition-shadow min-w-0"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute top-2 right-2 sm:top-3 sm:right-3 px-2.5 sm:px-3 py-1 rounded-full bg-luxury-navy/80 text-white text-xs font-medium">
                  {project.status}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-luxury-navy/90 to-transparent p-3 sm:p-4">
                  <p className="text-luxury-gold-light text-xs sm:text-sm">{project.location}</p>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white">{project.title}</h3>
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <p className="text-luxury-gold font-semibold text-sm sm:text-base">{project.priceRange}</p>
                <p className="text-luxury-navy/70 text-xs sm:text-sm mt-1">Builder: {project.builder}</p>
                <a
                  href="#lead-form"
                  className="mt-3 sm:mt-4 inline-flex items-center min-h-[44px] text-luxury-gold-dark font-medium text-sm hover:text-luxury-gold transition-colors touch-manipulation"
                >
                  Enquire now
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-luxury-navy/70 py-12">
            No projects match your filters. Try adjusting or{' '}
            <a href="#lead-form" className="text-luxury-gold font-medium">
              request a custom list
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
}
