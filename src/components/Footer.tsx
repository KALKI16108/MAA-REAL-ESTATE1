import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-luxury-navy text-white py-8 sm:py-10 md:py-12">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 min-w-0">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="min-w-0">
            <p className="font-display text-lg sm:text-xl font-semibold text-luxury-gold-light">
              Maa Real Estate Consultant
            </p>
            <p className="text-white/70 text-xs sm:text-sm mt-1">Suresh Banka · Malad East, Mumbai</p>
            <p className="text-white/60 text-xs mt-2">MAHA RERA Registered</p>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 sm:gap-6" aria-label="Footer navigation">
            <Link href="#projects" className="text-white/80 hover:text-luxury-gold text-xs sm:text-sm py-2 touch-manipulation min-h-[44px] flex items-center justify-center">
              Projects
            </Link>
            <Link href="#why-us" className="text-white/80 hover:text-luxury-gold text-xs sm:text-sm py-2 touch-manipulation min-h-[44px] flex items-center justify-center">
              Why Us
            </Link>
            <Link href="#investors" className="text-white/80 hover:text-luxury-gold text-xs sm:text-sm py-2 touch-manipulation min-h-[44px] flex items-center justify-center">
              Investors
            </Link>
            <Link href="#about" className="text-white/80 hover:text-luxury-gold text-xs sm:text-sm py-2 touch-manipulation min-h-[44px] flex items-center justify-center">
              About
            </Link>
            <Link href="#contact" className="text-white/80 hover:text-luxury-gold text-xs sm:text-sm py-2 touch-manipulation min-h-[44px] flex items-center justify-center">
              Contact
            </Link>
          </nav>
        </div>
        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/10 text-center text-white/60 text-xs sm:text-sm">
          <p>© {new Date().getFullYear()} Maa Real Estate Consultant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
