import { BUSINESS, CANONICAL_HOST, GBP_URL, PROFILES, SERVICE_MENU } from '@/config/site';
import { CURRENCY, PRICE_RANGE, type PriceUnit } from '@/config/pricing';
import { canonicalUrl } from '@/lib/url';

/**
 * JSON-LD builders. Every builder returns a plain object; pages compose the
 * ones that accurately describe their content and render them via <JsonLd>.
 */

const ORG_ID = `${CANONICAL_HOST}/#organization`;
const SITE_ID = `${CANONICAL_HOST}/#website`;
const FOUNDER_ID = `${CANONICAL_HOST}/#founder`;

const AREA_SERVED = [
  ...BUSINESS.serviceAreas.map((name) => ({ '@type': 'City', name })),
  { '@type': 'State', name: 'Gujarat' },
  { '@type': 'Country', name: 'India' },
];

export function organizationSchema() {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: BUSINESS.name,
    alternateName: BUSINESS.otherNames,
    description:
      'A healthcare website design studio in Mehsana, Gujarat. Website design and development, reels and posts, Google Business Profiles and local SEO for doctors, clinics and hospitals across Gujarat, the rest of India and abroad.',
    url: `${CANONICAL_HOST}/`,
    // What kind of business this is, in a vocabulary that is not our own —
    // a search engine reconciling this entity with the "Website designer"
    // category on the Google listing has something external to match against.
    additionalType: 'https://en.wikipedia.org/wiki/Web_design',
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    foundingDate: '2026',
    foundingLocation: { '@type': 'Place', name: `${BUSINESS.address.locality}, ${BUSINESS.address.region}, India` },
    logo: `${CANONICAL_HOST}/logo.svg`,
    image: `${CANONICAL_HOST}/og-default.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.locality,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: BUSINESS.hours.days,
      opens: BUSINESS.hours.opens,
      closes: BUSINESS.hours.closes,
    },
    // One studio, in Mehsana. `areaServed` lists places served, never staffed:
    // the cities with a page of their own, then the State and the country.
    areaServed: AREA_SERVED,
    founder: { '@id': FOUNDER_ID },
    // Omitted entirely while empty. `"sameAs": []` is a declared-and-blank
    // claim; leaving the property out says nothing, which was the truth until
    // the Google listing existed.
    ...(PROFILES.length ? { sameAs: PROFILES } : {}),
    // The listing this entity is, stated as the map for it. `hasMap` and
    // `sameAs` carrying the same CID is what lets a search engine reconcile
    // the site and the profile as one business rather than two.
    hasMap: GBP_URL,
    // How to reach the studio, with the languages it answers in.
    // `availableLanguage` is not valid on the organisation itself, which is
    // why it hangs off the contact point.
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BUSINESS.phone,
      email: BUSINESS.email,
      contactType: 'customer service',
      availableLanguage: ['English', 'Gujarati', 'Hindi'],
    },
    /*
     * What this studio demonstrably works on, drawn from what the site
     * actually publishes: a page per service, a page per specialty, a page per
     * town. Relevance in local search is decided on topic, and this is the
     * machine-readable statement of the topics — not a keyword list, which is
     * why every entry here maps to a page that exists.
     */
    knowsAbout: [
      'Website design for doctors and clinics',
      'Hospital website design and development',
      'Clinic website redesign on an existing domain',
      'What a clinic website costs in India',
      'Google Business Profile for doctors and clinics',
      'Local SEO for doctors and clinics',
      'Social media for doctors: reels, posts and carousels',
      'Reel editing for doctors and clinics',
      'NMC guidelines on advertising by doctors, 2026',
      'Gujarati and English websites for clinics',
      'Domain and hosting ownership for clinics',
      'Dental, dermatology, physiotherapy, eye, orthopaedic, gynaecology and paediatric clinic websites',
      'Web accessibility and page speed',
    ],
    /*
     * The services by name, each with the page that describes it. `serviceType`
     * stood here until 2026-12-24; it belongs to a Service, not to a business,
     * so nothing was obliged to read it. Names come from SERVICE_MENU, which is
     * also the menu a visitor sees.
     */
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services for doctors, clinics and hospitals',
      itemListElement: SERVICE_MENU.flatMap((g) =>
        g.items.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', '@id': `${CANONICAL_HOST}/#service-${s.href.split('/').pop()}`, name: `${s.label} for clinics and hospitals`, url: canonicalUrl(s.href) },
        })),
      ),
    },
    slogan: 'We design what patients see before they visit you.',
    priceRange: PRICE_RANGE,
    currenciesAccepted: CURRENCY,
  };
}

export function founderSchema(imageUrl?: string) {
  return {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: BUSINESS.founder,
    jobTitle: 'Founder and website designer',
    worksFor: { '@id': ORG_ID },
    ...(imageUrl ? { image: imageUrl } : {}),
    description:
      'Technologist and founder of CareInflow. Studied IT and web development in Gujarat, cybersecurity in Canada, and supported Microsoft Azure customers at Sherweb, a Microsoft partner, before returning to India to build CareInflow.',
    knowsAbout: ['Website design for doctors, clinics and hospitals', 'Web development', 'Local SEO', 'Cybersecurity', 'NMC guidelines on advertising by doctors, 2026'],
  };
}

export function webSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: `${CANONICAL_HOST}/`,
    name: BUSINESS.name,
    // In order of preference. Google's advice is to end with the bare domain,
    // which it falls back to when it is not sure of the others.
    alternateName: [...BUSINESS.otherNames, CANONICAL_HOST.replace(/^https:\/\/(www\.)?/, '')],
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
  };
}

export function webPageSchema(opts: { path: string; title: string; description: string; type?: string }) {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${canonicalUrl(opts.path)}#webpage`,
    url: canonicalUrl(opts.path),
    name: opts.title,
    description: opts.description,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: 'en-IN',
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

/**
 * A published starting price. `from` prices are modelled as `minPrice` on a
 * price specification rather than a flat `price`, because that is what they
 * honestly are: the real figure is fixed in writing before work starts.
 */
export interface PriceOffer {
  from: number;
  unit: PriceUnit;
}

/**
 * `month` and `page` are both *rates*, so they need a unit — published as a
 * flat figure, a ₹3,499-per-page rate reads as the whole price of the work.
 */
const UNIT_TEXT: Partial<Record<PriceUnit, string>> = { month: 'MONTH', page: 'PAGE', piece: 'EACH' };

function priceSpecification({ from, unit }: PriceOffer) {
  const unitText = UNIT_TEXT[unit];
  return {
    '@type': unitText ? 'UnitPriceSpecification' : 'PriceSpecification',
    priceCurrency: CURRENCY,
    minPrice: from,
    valueAddedTaxIncluded: false,
    ...(unitText ? { unitText } : {}),
    ...(unit === 'month' ? { billingDuration: 1, billingIncrement: 1 } : {}),
  };
}

function offer(opts: PriceOffer & { name?: string; description?: string; url?: string }) {
  return {
    '@type': 'Offer',
    ...(opts.name ? { name: opts.name } : {}),
    ...(opts.description ? { description: opts.description } : {}),
    ...(opts.url ? { url: canonicalUrl(opts.url) } : {}),
    priceCurrency: CURRENCY,
    priceSpecification: priceSpecification(opts),
    availability: 'https://schema.org/InStock',
    seller: { '@id': ORG_ID },
  };
}

/**
 * `id` is the service slug. It gives every Service node a stable `@id`, so the
 * five listed on /services and the one on each detail page resolve to the same
 * entity instead of six unrelated ones.
 */
export function serviceSchema(opts: {
  id: string;
  name: string;
  description: string;
  path: string;
  offer?: PriceOffer;
}) {
  return {
    '@type': 'Service',
    '@id': `${CANONICAL_HOST}/#service-${opts.id}`,
    name: opts.name,
    description: opts.description,
    url: canonicalUrl(opts.path),
    provider: { '@id': ORG_ID },
    areaServed: AREA_SERVED,
    serviceType: opts.name,
    ...(opts.offer ? { offers: offer({ ...opts.offer, url: opts.path }) } : {}),
  };
}

/**
 * The published price list, as one catalog. Rendered on /pricing only — it
 * must describe exactly what that page shows, so search engines and AI
 * assistants quote the same numbers a visitor reads.
 */
export function offerCatalogSchema(opts: {
  name: string;
  path: string;
  offers: Array<{ name: string; description: string; from: number; unit: PriceUnit }>;
}) {
  return {
    '@type': 'OfferCatalog',
    '@id': `${canonicalUrl(opts.path)}#offers`,
    name: opts.name,
    url: canonicalUrl(opts.path),
    provider: { '@id': ORG_ID },
    itemListElement: opts.offers.map((o, i) => ({
      '@type': 'Offer',
      position: i + 1,
      name: o.name,
      description: o.description,
      priceCurrency: CURRENCY,
      priceSpecification: priceSpecification(o),
      availability: 'https://schema.org/InStock',
      seller: { '@id': ORG_ID },
      itemOffered: {
        '@type': 'Service',
        name: o.name,
        provider: { '@id': ORG_ID },
        areaServed: BUSINESS.serviceAreas.map((name) => ({ '@type': 'City', name })),
      },
    })),
  };
}

export function faqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

/** An ImageObject with real dimensions — what Article rich results ask for. */
export interface SchemaImage {
  url: string;
  width: number;
  height: number;
  alt?: string;
}

const imageObject = (img: SchemaImage) => ({
  '@type': 'ImageObject',
  url: img.url,
  width: img.width,
  height: img.height,
  ...(img.alt ? { caption: img.alt } : {}),
});

/**
 * Case studies. Previously these carried only WebPage + BreadcrumbList, which
 * made the site's strongest proof pages its least described ones. `Article`
 * with an `image` is what earns them a result with a picture attached.
 */
export function caseStudySchema(opts: {
  path: string;
  title: string;
  description: string;
  client: string;
  year: number;
  image: SchemaImage;
  liveUrl?: string;
  /**
   * A demonstration build has no client. `mentions` would assert to a search
   * engine that the practice named in it is a real Organization, which is the
   * one claim a demo must never make, so it is dropped.
   */
  demo?: boolean;
}) {
  return {
    '@type': 'Article',
    '@id': `${canonicalUrl(opts.path)}#article`,
    headline: opts.title,
    description: opts.description,
    url: canonicalUrl(opts.path),
    image: imageObject(opts.image),
    datePublished: `${opts.year}-01-01`,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: canonicalUrl(opts.path),
    inLanguage: 'en-IN',
    about: {
      '@type': 'CreativeWork',
      name: opts.title,
      creator: { '@id': ORG_ID },
      ...(opts.liveUrl ? { url: opts.liveUrl } : {}),
    },
    ...(opts.demo ? {} : { mentions: { '@type': 'Organization', name: opts.client } }),
  };
}

/** An ordered list of pages — what a collection page is actually listing. */
export function itemListSchema(opts: {
  path: string;
  name: string;
  items: Array<{ name: string; path: string }>;
}) {
  return {
    '@type': 'ItemList',
    '@id': `${canonicalUrl(opts.path)}#list`,
    name: opts.name,
    numberOfItems: opts.items.length,
    itemListElement: opts.items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: canonicalUrl(item.path),
    })),
  };
}

export function articleSchema(opts: {
  path: string;
  title: string;
  description: string;
  publishDate: Date;
  updatedDate?: Date;
  image?: SchemaImage;
}) {
  return {
    '@type': 'BlogPosting',
    headline: opts.title,
    description: opts.description,
    url: canonicalUrl(opts.path),
    datePublished: opts.publishDate.toISOString().slice(0, 10),
    dateModified: (opts.updatedDate ?? opts.publishDate).toISOString().slice(0, 10),
    ...(opts.image ? { image: imageObject(opts.image) } : {}),
    author: { '@id': FOUNDER_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: canonicalUrl(opts.path),
    inLanguage: 'en-IN',
  };
}

/** Wrap composed schema objects into one @graph document. */
export function graph(...schemas: object[]) {
  return { '@context': 'https://schema.org', '@graph': schemas };
}
