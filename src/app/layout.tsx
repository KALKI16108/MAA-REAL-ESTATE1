import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';
import JsonLd from '@/components/JsonLd';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://maarealestate.com';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0F172A',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Maa Real Estate Consultant | Luxury Properties in Mumbai | Suresh Banka',
    template: '%s | Maa Real Estate Consultant Mumbai',
  },
  description:
    'Trusted MAHA RERA registered consultant for luxury residential properties in Mumbai (₹2–5 Crore). Elite buyers & investors. Malad East. Direct builder inventory. 15+ years experience.',
  keywords: [
    'luxury property Mumbai',
    '2 crore flat Mumbai',
    '3 crore flat Mumbai',
    '4 crore flat Mumbai',
    '5 crore flat Mumbai',
    'high end real estate Mumbai',
    'MAHA RERA consultant',
    'Malad East luxury flats',
    'Mumbai luxury residential',
    'luxury flats Malad East',
    'Suresh Banka real estate',
    'RERA registered consultant Mumbai',
    'premium apartments Mumbai',
    'luxury real estate consultant',
  ],
  authors: [{ name: 'Maa Real Estate Consultant', url: SITE_URL }],
  creator: 'Maa Real Estate Consultant',
  publisher: 'Maa Real Estate Consultant',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Maa Real Estate Consultant',
    title: 'Maa Real Estate Consultant | Luxury Properties in Mumbai (₹2–5 Cr)',
    description:
      'Trusted MAHA RERA consultant. Luxury residential ₹2–5 Crore. Malad East, Mumbai. Direct builder inventory. Suresh Banka.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Maa Real Estate Consultant - Luxury Properties in Mumbai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maa Real Estate Consultant | Luxury Properties Mumbai',
    description: 'MAHA RERA consultant. Luxury residential ₹2–5 Cr. Malad East. Suresh Banka.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  category: 'real estate',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-body antialiased text-luxury-navy bg-luxury-cream overflow-x-hidden min-w-0">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
