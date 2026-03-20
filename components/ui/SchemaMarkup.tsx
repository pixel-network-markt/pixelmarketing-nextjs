const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://pixelmarketing.pl';

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: 'Pixel Marketing',
  alternateName: 'Pixel Marketing — Paweł Worwa',
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-dark.png`,
  image: `${SITE_URL}/images/logo-dark.png`,
  description: 'Strony internetowe, sklepy e-commerce, pozycjonowanie SEO, automatyzacje i agenci AI dla firm budowlanych i usługowych.',
  telephone: '+48537163074',
  email: 'biuro@pixelmarketing.pl',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'ul. Mickiewicza 1a/10',
    addressLocality: 'Środa Śląska',
    postalCode: '55-300',
    addressCountry: 'PL',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 51.1547,
    longitude: 16.5933,
  },
  areaServed: {
    '@type': 'Country',
    name: 'Poland',
  },
  priceRange: '$$',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '17:00',
  },
  sameAs: [],
  founder: {
    '@type': 'Person',
    name: 'Paweł Worwa',
  },
  taxID: '9131612760',
};

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function OrganizationSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
    />
  );
}

export function BreadcrumbSchema({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebPageSchema({ title, description, url }: { title: string; description: string; url: string }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ArticleSchema({ title, description, url, datePublished, author, image }: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  author?: string;
  image?: string;
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    datePublished,
    author: {
      '@type': 'Person',
      name: author || 'Paweł Worwa',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Pixel Marketing',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo-dark.png` },
    },
    ...(image ? { image } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
