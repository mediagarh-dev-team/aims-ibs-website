/**
 * _helper/seo.js
 *
 * generateSEO()  — returns a Next.js `Metadata` object
 * buildJsonLd()  — returns a JSON-LD WebPage schema object (inject via <script>)
 * resolveImage() — makes any image path/URL absolute and Cloudinary-safe
 */

const SITE_NAME = 'AIMS IBS';
const SITE_URL = (() => {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? '';
  return raw.startsWith('http') ? raw.replace(/\/$/, '') : 'https://www.aimsibs.com';
})();
const DEFAULT_OG_IMAGE = '/images/home/life-at-ibs-img-21.webp';

/* ── Make any image path/URL a fully-qualified https URL ──────── */
export function resolveImage(image) {
  if (!image) return `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  // Already absolute (Cloudinary, CDN, etc.)
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  // Root-relative
  const path = image.startsWith('/') ? image : `/${image}`;
  return `${SITE_URL}${path}`;
}

/* ── Main metadata builder ────────────────────────────────────── */
/**
 * @param {{
 *   title: string,
 *   description: string,
 *   keywords?: string,
 *   image?: string,        // relative path OR absolute Cloudinary URL
 *   path?: string,         // canonical path e.g. "/admission-process"
 *   index?: boolean,
 * }} opts
 * @returns {import('next').Metadata}
 */
export function generateSEO({
  title,
  description,
  keywords = '',
  image = DEFAULT_OG_IMAGE,
  path = '/',
  index = true,
}) {
  const canonicalUrl = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const ogImageUrl = resolveImage(image);

  return {
    title,
    description,
    ...(keywords && { keywords }),

    alternates: {
      canonical: canonicalUrl,
    },

    robots: index
      ? { index: true, follow: true, googleBot: { index: true, follow: true } }
      : { index: false, follow: false, googleBot: { index: false, follow: false } },

    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_IN',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
      site: '@AIMSIBS',
    },

    // Verification tags — fill in if you have Search Console / Bing etc.
    // verification: { google: 'xxx', yandex: 'xxx' },
  };
}

/* ── JSON-LD WebPage schema ───────────────────────────────────── */
/**
 * Returns a JSON-LD object for a WebPage.
 * Inject it in layout/page via:
 *   <script type="application/ld+json"
 *     dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(opts)) }}
 *   />
 *
 * @param {{
 *   title: string,
 *   description: string,
 *   path?: string,
 *   image?: string,
 *   datePublished?: string,   // ISO string
 *   dateModified?: string,    // ISO string
 *   breadcrumbs?: Array<{ name: string, item: string }>
 * }} opts
 */
export function buildJsonLd({
  title,
  description,
  path = '/',
  image,
  datePublished,
  dateModified,
  breadcrumbs,
}) {
  const url = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const ogImageUrl = resolveImage(image);

  const webpage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url,
    url,
    name: title,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    primaryImageOfPage: { '@type': 'ImageObject', url: ogImageUrl },
    ...(datePublished && { datePublished }),
    ...(dateModified && { dateModified }),
  };

  if (breadcrumbs?.length) {
    webpage.breadcrumb = {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: crumb.name,
        item: crumb.item.startsWith('http') ? crumb.item : `${SITE_URL}${crumb.item}`,
      })),
    };
  }

  return webpage;
}

/* ── Organisation schema (inject once in root layout) ────────── */
export function buildOrganisationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': `${SITE_URL}/#organisation`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/images/logo.svg`,
    },
    sameAs: [
      'https://www.facebook.com/AIMSIBS',
      'https://www.instagram.com/aims_ibs',
      'https://www.linkedin.com/school/aims-ibs',
      'https://www.youtube.com/@AIMSIBS',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 1, 2nd Cross, Dollars Colony, BSK 2nd Stage',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      postalCode: '560070',
      addressCountry: 'IN',
    },
  };
}
