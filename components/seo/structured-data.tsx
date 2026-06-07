import { business } from '@/content/config';

export function buildHairSalonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    name: business.name,
    image: `${business.url}/gallery/placeholder-1.jpg`,
    '@id': business.url,
    url: business.url,
    telephone: business.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.street,
      addressLocality: business.city,
      postalCode: business.postalCode,
      addressRegion: business.region,
      addressCountry: business.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
  } as const;
}

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildHairSalonJsonLd()) }}
    />
  );
}
