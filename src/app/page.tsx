import type { Metadata } from 'next';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedProjects from '@/components/FeaturedProjects';
import WhyChooseUs from '@/components/WhyChooseUs';
import InvestorSection from '@/components/InvestorSection';
import LeadCapture from '@/components/LeadCapture';
import Testimonials from '@/components/Testimonials';
import AboutConsultant from '@/components/AboutConsultant';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://maarealestate.com';

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" role="main">
        <Hero />
        <FeaturedProjects />
        <WhyChooseUs />
        <InvestorSection />
        <LeadCapture />
        <Testimonials />
        <AboutConsultant />
        <Contact />
        <Footer />
      </main>
      <WhatsAppButton />
    </>
  );
}
