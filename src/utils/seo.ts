import { FAQ_ITEMS, type FaqItem } from '../data/dociscanContent';

export type RoutePath = '/' | '/features' | '/faq' | '/about';

export const SITE_URL = 'https://www.dociscan.in';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LASTMOD_DATE = '2026-12-25';

export const REAL_SOCIAL_PROFILES = [
  'https://www.linkedin.com/in/krishna-gupta-2a5099380',
  'https://github.com/krishna-gupta94',
] as const;

export const DOCISCAN_BRAND_DESCRIPTION =
  'AI voice receptionist for hospitals and clinics in India that answers incoming calls 24x7 in Hindi and Indian English and books patient appointments automatically.';

export interface RouteSeoMeta {
  path: RoutePath;
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  twitterDescription: string;
}

export const ROUTE_SEO_META: Record<RoutePath, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: 'Dociscan — AI Voice Receptionist for Hospitals in India',
    description:
      'Dociscan answers hospital calls 24×7 in Hindi and Indian English, books appointments automatically with unique Appointment IDs, and logs full transcripts.',
    canonical: `${SITE_URL}/`,
    ogTitle: 'Dociscan — AI Voice Receptionist for Hospitals in India',
    ogDescription:
      'Har Call. Har Mareez. Bina Miss Kiye. Talk to our live AI hospital receptionist in Hindi or English and see a real appointment booking happen.',
    twitterDescription:
      'AI voice receptionist for hospitals and clinics in India. 24×7 Hindi & English call handling and automated appointment booking.',
  },
  '/features': {
    path: '/features',
    title: 'Features — Dociscan AI Voice Receptionist for Hospitals',
    description:
      'Explore Dociscan features: 24×7 call pickup, Hindi and Indian English booking, unique Appointment IDs, transcripts, isolated DB, and Smart Feature Add-ons.',
    canonical: `${SITE_URL}/features`,
    ogTitle: 'Dociscan Features — AI Voice Receptionist & Smart Feature Add-ons',
    ogDescription:
      'See how Dociscan handles hospital appointment calls 24×7 in Hindi and English with unique Appointment IDs, call transcripts, and WhatsApp add-ons.',
    twitterDescription:
      '24×7 Hindi & Indian English pickup, verified booking, Appointment IDs, transcripts, isolated hospital DB, and WhatsApp Smart Feature Add-ons.',
  },
  '/faq': {
    path: '/faq',
    title: 'FAQ — Dociscan AI Voice Receptionist for Hospitals',
    description:
      'Answers to common questions about Dociscan: Hindi and English support, AI disclosure, unclear audio retries, hardware needs, call volume, and data safety.',
    canonical: `${SITE_URL}/faq`,
    ogTitle: 'Dociscan FAQ — Questions from Hospital Directors & Reception Teams',
    ogDescription:
      'Clear answers about how Dociscan answers hospital calls in Hindi and Indian English, protects patient data, and books verified appointments.',
    twitterDescription:
      'Frequently asked questions about Dociscan AI voice receptionist for Indian hospitals and clinics.',
  },
  '/about': {
    path: '/about',
    title: 'About Dociscan — AI Receptionist for Indian Hospitals',
    description:
      'Learn what Dociscan is, which hospitals and clinics in India it serves, how the 3-day free demo works, and how to reach Dociscan on WhatsApp 94104 60640.',
    canonical: `${SITE_URL}/about`,
    ogTitle: 'About Dociscan — AI Voice Receptionist for Hospitals & Clinics',
    ogDescription:
      'Built for hospitals and clinics in India to answer every call 24×7 in Hindi and simple Indian English and book appointments digitally.',
    twitterDescription:
      'About Dociscan, who it serves, how the 3-day free demo works, and direct WhatsApp contact.',
  },
};

export const ALL_ROUTES: RoutePath[] = ['/', '/features', '/faq', '/about'];

export function normalizeRoutePath(pathname: string): RoutePath {
  const cleaned = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  if (cleaned === '/features' || cleaned === '/faq' || cleaned === '/about') {
    return cleaned;
  }
  return '/';
}

const ORGANIZATION_REF = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Dociscan',
  url: `${SITE_URL}/`,
};

export const ORGANIZATION_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Dociscan',
  url: `${SITE_URL}/`,
  logo: OG_IMAGE_URL,
  description: DOCISCAN_BRAND_DESCRIPTION,
  sameAs: [...REAL_SOCIAL_PROFILES],
};

export const WEBSITE_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Dociscan',
  url: `${SITE_URL}/`,
  publisher: ORGANIZATION_REF,
};

export const SOFTWARE_APP_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Dociscan',
  url: `${SITE_URL}/`,
  applicationCategory: 'HealthApplication',
  operatingSystem: 'Web',
  description: DOCISCAN_BRAND_DESCRIPTION,
  publisher: ORGANIZATION_REF,
};

export function buildFaqPageJsonLd(items: FaqItem[] = FAQ_ITEMS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(route: RoutePath) {
  const labels: Record<RoutePath, string> = {
    '/': 'Home',
    '/features': 'Features',
    '/faq': 'FAQ',
    '/about': 'About',
  };

  const itemListElement = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`,
    },
  ];

  if (route !== '/') {
    itemListElement.push({
      '@type': 'ListItem',
      position: 2,
      name: labels[route],
      item: `${SITE_URL}${route}`,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };
}

export function getRouteJsonLdBlocks(route: RoutePath): object[] {
  if (route === '/') {
    return [ORGANIZATION_JSONLD, WEBSITE_JSONLD, SOFTWARE_APP_JSONLD];
  }
  if (route === '/features') {
    return [
      ORGANIZATION_JSONLD,
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: ROUTE_SEO_META['/features'].title,
        url: ROUTE_SEO_META['/features'].canonical,
        description: ROUTE_SEO_META['/features'].description,
        isPartOf: { '@id': WEBSITE_ID, name: 'Dociscan', url: `${SITE_URL}/` },
        publisher: ORGANIZATION_REF,
      },
      buildBreadcrumbJsonLd('/features'),
    ];
  }
  if (route === '/faq') {
    return [buildFaqPageJsonLd(FAQ_ITEMS), buildBreadcrumbJsonLd('/faq')];
  }
  return [
    ORGANIZATION_JSONLD,
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: ROUTE_SEO_META['/about'].title,
      url: ROUTE_SEO_META['/about'].canonical,
      description: ROUTE_SEO_META['/about'].description,
      isPartOf: { '@id': WEBSITE_ID, name: 'Dociscan', url: `${SITE_URL}/` },
      about: ORGANIZATION_REF,
    },
    buildBreadcrumbJsonLd('/about'),
  ];
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function buildRouteHeadHtml(route: RoutePath): string {
  const meta = ROUTE_SEO_META[route];
  const jsonLdScripts = getRouteJsonLdBlocks(route)
    .map(
      (block) =>
        `    <script type="application/ld+json">\n${JSON.stringify(block, null, 2)
          .split('\n')
          .map((line) => `      ${line}`)
          .join('\n')}\n    </script>`,
    )
    .join('\n');

  return [
    `    <title>${escapeHtmlAttr(meta.title)}</title>`,
    `    <meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    `    <link rel="canonical" href="${escapeHtmlAttr(meta.canonical)}" />`,
    `    <link rel="icon" href="/favicon.ico" sizes="any" />`,
    `    <link rel="icon" type="image/png" sizes="192x192" href="/favicon.png" />`,
    `    <link rel="apple-touch-icon" href="/favicon.png" />`,
    `    <meta property="og:title" content="${escapeHtmlAttr(meta.ogTitle)}" />`,
    `    <meta property="og:description" content="${escapeHtmlAttr(meta.ogDescription)}" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:site_name" content="Dociscan" />`,
    `    <meta property="og:url" content="${escapeHtmlAttr(meta.canonical)}" />`,
    `    <meta property="og:image" content="${escapeHtmlAttr(OG_IMAGE_URL)}" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="Dociscan — AI Voice Receptionist for Hospitals in India" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtmlAttr(meta.ogTitle)}" />`,
    `    <meta name="twitter:description" content="${escapeHtmlAttr(meta.twitterDescription)}" />`,
    `    <meta name="twitter:image" content="${escapeHtmlAttr(OG_IMAGE_URL)}" />`,
    `    <meta name="twitter:image:alt" content="Dociscan — AI Voice Receptionist for Hospitals in India" />`,
    jsonLdScripts,
  ].join('\n');
}
