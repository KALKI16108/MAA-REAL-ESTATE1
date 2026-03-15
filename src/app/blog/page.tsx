import type { Metadata } from 'next';
import Link from 'next/link';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://maarealestate.com';

export const metadata: Metadata = {
  title: 'Market Insights',
  description:
    'Luxury real estate market insights, Mumbai property trends, and investment updates from Maa Real Estate Consultant. Price trends, rental yield, and RERA updates.',
  keywords: [
    'Mumbai real estate blog',
    'luxury property trends Mumbai',
    'real estate market insights',
    'Mumbai property investment',
    'RERA updates',
  ],
  openGraph: {
    title: 'Market Insights | Maa Real Estate Consultant Mumbai',
    description: 'Luxury real estate market insights and Mumbai property trends.',
    url: `${SITE_URL}/blog`,
    type: 'website',
  },
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  robots: 'index, follow',
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-luxury-cream pt-24 pb-20">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h1 className="font-display text-4xl font-semibold text-luxury-navy mb-4">
            Market Insights
          </h1>
          <p className="text-luxury-navy/70 mb-8">
            Blog system ready for market updates, price trends, and investment insights. Content coming soon.
          </p>
        </header>
        <nav aria-label="Breadcrumb">
          <Link
            href="/"
            className="inline-flex items-center text-luxury-gold font-medium hover:text-luxury-gold-dark"
          >
            ← Back to Home
          </Link>
        </nav>
      </article>
    </div>
  );
}
