import { site } from '@/data/site';
import type { Breadcrumb, Service } from '@/types';

/**
 * JSON-LD (schema.org) del sitio. Las URL son absolutas a partir de `site` (astro.config.mjs).
 * La empresa lleva un @id fijo para que las demás entidades la referencien sin repetir sus datos.
 */

const abs = (path: string, base: URL): string => new URL(path, base).href;

const organizationId = (base: URL): string => abs('/#organization', base);
const websiteId = (base: URL): string => abs('/#website', base);

/** @id de la página y de sus migas de pan, para enlazarlas dentro del grafo. */
export const pageIds = (url: string) => ({ page: `${url}#webpage`, breadcrumb: `${url}#breadcrumb` });

/** Empresa y sitio web; va en todas las páginas. */
export const siteSchema = (base: URL) => {
  const { business, contact } = site;
  return [
    {
      '@type': 'GeneralContractor',
      '@id': organizationId(base),
      name: site.name,
      legalName: business.legalName,
      description: site.description,
      url: abs('/', base),
      logo: {
        '@type': 'ImageObject',
        '@id': abs('/#logo', base),
        url: abs(site.logo.src, base),
        width: site.logo.width,
        height: site.logo.height,
        caption: site.name,
      },
      image: abs(site.ogImage, base),
      telephone: contact.phoneHref,
      email: contact.email,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: contact.phoneHref,
        email: contact.email,
        contactType: 'sales',
        areaServed: 'DO',
        availableLanguage: ['es'],
      },
      foundingDate: String(business.foundingYear),
      address: {
        '@type': 'PostalAddress',
        streetAddress: business.streetAddress,
        addressLocality: business.locality,
        postalCode: business.postalCode,
        addressRegion: business.region,
        addressCountry: business.country,
      },
      geo: { '@type': 'GeoCoordinates', ...business.geo },
      hasMap: contact.googleProfileUrl,
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: business.openingHours.days,
        opens: business.openingHours.opens,
        closes: business.openingHours.closes,
      },
      areaServed: { '@type': 'Country', name: 'República Dominicana' },
      sameAs: [...site.socials.map((s) => s.href), contact.googleProfileUrl],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId(base),
      url: abs('/', base),
      name: site.name,
      inLanguage: 'es-DO',
      publisher: { '@id': organizationId(base) },
    },
  ];
};

/** Migas de pan; el último elemento (la página actual) va sin URL. */
export const breadcrumbSchema = (crumbs: Breadcrumb[], base: URL, url: string) => ({
  '@type': 'BreadcrumbList',
  '@id': pageIds(url).breadcrumb,
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.label,
    ...(c.href && { item: abs(c.href, base) }),
  })),
});

/**
 * La página como entidad: une el sitio, las migas de pan y la imagen principal. En la portada y en Nosotros la
 * página trata de la empresa (`about`).
 */
export const webPageSchema = (
  opts: { url: string; title: string; description: string; type?: string; image?: { src: string; alt?: string; width?: number; height?: number }; hasBreadcrumb: boolean; aboutOrganization?: boolean },
  base: URL,
) => ({
  '@type': opts.type ?? 'WebPage',
  '@id': pageIds(opts.url).page,
  url: opts.url,
  name: opts.title,
  description: opts.description,
  inLanguage: 'es-DO',
  isPartOf: { '@id': websiteId(base) },
  ...(opts.aboutOrganization && { about: { '@id': organizationId(base) } }),
  ...(opts.hasBreadcrumb && { breadcrumb: { '@id': pageIds(opts.url).breadcrumb } }),
  ...(opts.image && {
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: abs(opts.image.src, base),
      ...(opts.image.alt && { caption: opts.image.alt }),
      ...(opts.image.width && { width: opts.image.width, height: opts.image.height }),
    },
  }),
});

export const serviceSchema = (service: Service, base: URL) => ({
  '@type': 'Service',
  '@id': abs(`/servicios/${service.slug}/#service`, base),
  mainEntityOfPage: { '@id': pageIds(abs(`/servicios/${service.slug}/`, base)).page },
  name: service.title,
  serviceType: service.category,
  description: service.tagline,
  url: abs(`/servicios/${service.slug}/`, base),
  image: abs(service.image.src, base),
  provider: { '@id': organizationId(base) },
  areaServed: { '@type': 'Country', name: 'República Dominicana' },
});
