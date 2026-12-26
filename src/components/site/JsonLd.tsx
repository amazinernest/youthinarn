import { SITE, type Settings } from '@/lib/content/site';

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export const organizationLd = (s: Settings) => ({
  '@context': 'https://schema.org',
  '@type': 'NGO',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: 'YARN',
  url: SITE.url,
  logo: `${SITE.url}/icon.png`,
  description: SITE.description,
  email: s.email,
  telephone: s.phone.replace(/\s/g, ''),
  address: { '@type': 'PostalAddress', streetAddress: s.address, addressLocality: 'Ibadan', addressRegion: 'Oyo State', addressCountry: 'NG' },
  sameAs: [s.instagram, s.linkedin, s.x, s.facebook].filter(Boolean),
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE.url}${it.path}` })),
});
