const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://maarealestate.com';

export default function JsonLd() {
  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    '@id': `${SITE_URL}/#organization`,
    name: 'Maa Real Estate Consultant',
    description:
      'Trusted MAHA RERA registered consultant for luxury residential properties in Mumbai (₹2–5 Crore). Elite buyers and investors. Malad East. Direct builder inventory.',
    url: SITE_URL,
    telephone: '+91-9876543210',
    email: 'suresh@maarealestate.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Malad East',
      addressRegion: 'Mumbai',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 19.1865,
      longitude: 72.8574,
    },
    areaServed: {
      '@type': 'City',
      name: 'Mumbai',
      sameAs: 'https://en.wikipedia.org/wiki/Mumbai',
    },
    priceRange: '₹2–5 Crore',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '19:00',
    },
    sameAs: [],
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'Maa Real Estate Consultant',
    description: 'Luxury properties in Mumbai. MAHA RERA registered. Malad East.',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en-IN',
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}
