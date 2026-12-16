/**
 * getSeoData.js
 *
 * Server-side helper used in every page's generateMetadata().
 *
 * Flow:
 *   1. Fetch /api/seo/[slug]  (ISR-cached, 1 hour)
 *   2. Merge with static fallbacks  (never a blank page)
 *   3. Return a full Next.js Metadata object via generateSEO()
 *
 * Also exports getJsonLd(slug) for structured-data <script> tags.
 */

import { generateSEO, buildJsonLd } from '@/_helper/seo';

/* ── Static fallbacks — shown when DB has no doc for a slug ──── */
const DEFAULTS = {
  home: {
    title: 'MBA & PGDM in Bangalore | AIMS IBS Business School',
    description: 'AIMS IBS is a top-ranked business school in Bangalore offering MBA, PGDM and executive management programs with global collaborations and 100% placement support.',
    keywords: 'MBA Bangalore, PGDM Bangalore, business school Bangalore, AIMS IBS, management college, top B-school Bangalore',
    image: '/images/home/life-at-ibs-img-21.webp',
    path: '/',
  },
  'aims-ibs-family': {
    title: 'Welcome to the AIMS IBS Family | AIMS IBS Business School',
    description: 'Join the thriving AIMS IBS family of students, alumni and faculty. We see more than just students — we see futures taking shape.',
    keywords: 'AIMS IBS family, AIMS IBS community, management college Bangalore, business school family',
    image: '/images/about-us/family-img.webp',
    path: '/aims-ibs-family',
  },
  gallery: {
    title: 'Gallery | Campus Life at AIMS IBS Bangalore',
    description: 'Browse the AIMS IBS gallery — clubs, cultural festivals, sports, industrial visits, global exposure programs and campus life moments.',
    keywords: 'AIMS IBS gallery, campus photos Bangalore, student life AIMS IBS, college events photos',
    path: '/gallery',
  },
  'global-exposure': {
    title: 'Global Exposure & International Exchange | AIMS IBS',
    description: 'Global exposure trips, international industry visits, globally recognised credentials and university associations at AIMS IBS Bangalore.',
    keywords: 'global exposure program, international exchange Bangalore, study abroad B-school, global credentials AIMS IBS',
    path: '/global-exposure',
  },
  'accreditations-affiliations': {
    title: 'Accreditations & Affiliations | AIMS IBS',
    description: 'AIMS IBS is accredited by leading national and international bodies ensuring world-class management education in Bangalore.',
    keywords: 'AIMS IBS accreditation, AICTE approved, Bangalore University affiliation, B-school accreditation',
    path: '/accreditations-affiliations',
  },
  'admission-process': {
    title: 'Admission Process | AIMS IBS Business School',
    description: 'Simple and transparent admission process at AIMS IBS. Apply today for MBA, PGDM, BBA, BCA or B.Com programs in Bangalore.',
    keywords: 'AIMS IBS admission, MBA admission Bangalore, PGDM admission, how to apply AIMS IBS',
    path: '/admission-process',
  },
  'downloads-resources': {
    title: 'Downloads & Resources | AIMS IBS',
    description: 'Download brochures, handbooks, placement reports and other resources from AIMS IBS Business School.',
    keywords: 'AIMS IBS brochure download, MBA brochure Bangalore, placement report download',
    path: '/downloads-resources',
  },
  'education-loan-support': {
    title: 'Education Loan Support | AIMS IBS',
    description: 'AIMS IBS helps students secure education loans through leading banking partners for MBA and UG programs.',
    keywords: 'education loan MBA Bangalore, AIMS IBS loan support, management education loan',
    path: '/education-loan-support',
  },
  'experience-aims-ibs': {
    title: 'Experience AIMS IBS | Campus Life & Events',
    description: 'Discover the AIMS IBS campus experience — events, cultural activities, sports and vibrant student life in Bangalore.',
    keywords: 'AIMS IBS campus life, management college events Bangalore, student life AIMS IBS',
    path: '/experience-aims-ibs',
  },
  faq: {
    title: 'FAQ | AIMS IBS Business School',
    description: 'Find answers to frequently asked questions about AIMS IBS programs, admissions, fees, placements and campus life.',
    keywords: 'AIMS IBS FAQ, MBA Bangalore questions, management college FAQ',
    path: '/faq',
  },
  'industry-knowledge-partners': {
    title: 'Global Collaborations & Industry Partners | AIMS IBS',
    description: 'AIMS IBS collaborates with Harvard Business Publishing, international universities and leading industry partners for a global education.',
    keywords: 'AIMS IBS global partners, Harvard Business Publishing, international university tie-up Bangalore',
    path: '/industry-knowledge-partners',
  },
  'industry-relevant-certifications': {
    title: 'Industry Relevant Certifications | AIMS IBS',
    description: 'Students at AIMS IBS earn 15+ industry certifications alongside their management degree for a competitive career edge.',
    keywords: 'MBA certifications Bangalore, AIMS IBS certifications, industry certifications management',
    path: '/industry-relevant-certifications',
  },
  'loa-eoa': {
    title: 'LOA & EOA | AIMS IBS',
    description: 'Letter of Approval and Extension of Approval details for AIMS IBS management programs.',
    keywords: 'AIMS IBS LOA, AICTE letter of approval, EOA AIMS IBS',
    path: '/loa-eoa',
  },
  'mba-induction-program': {
    title: 'MBA Induction Program | AIMS IBS',
    description: 'The AIMS IBS MBA induction program prepares students for a transformative journey in management education.',
    keywords: 'MBA induction program Bangalore, AIMS IBS MBA orientation, management program induction',
    path: '/mba-induction-program',
  },
  'our-360-degree-training-approach': {
    title: '360° Training Approach | AIMS IBS SPARK Model',
    description: 'The AIMS IBS SPARK model delivers a holistic 360-degree training approach covering skills, practical exposure, attitude, recreation and knowledge.',
    keywords: 'AIMS IBS SPARK model, 360 degree training MBA, holistic management education Bangalore',
    path: '/our-360-degree-training-approach',
  },
  'placement-statistics': {
    title: 'Placement Statistics | AIMS IBS Business School',
    description: 'AIMS IBS delivers 94% placement rate with ₹14.5 LPA highest package. View our placement statistics and recruiter list.',
    keywords: 'AIMS IBS placements, MBA placement statistics Bangalore, highest package AIMS IBS, placement rate',
    path: '/placement-statistics',
  },
  'privacy-policy': {
    title: 'Privacy Policy | AIMS IBS',
    description: 'Read the AIMS IBS privacy policy to understand how we collect, use and protect your information.',
    path: '/privacy-policy',
    index: false,
  },
  'proud-batches': {
    title: 'Proud Batches | AIMS IBS Alumni',
    description: 'Celebrating AIMS IBS batches and their outstanding achievements across top companies worldwide.',
    keywords: 'AIMS IBS alumni, proud batches AIMS IBS, management college alumni Bangalore',
    path: '/proud-batches',
  },
  'rankings-credentials-our-strenghts': {
    title: 'Rankings & Credentials | AIMS IBS',
    description: 'AIMS IBS is ranked 50th by Times B-School and 46th by IIRF. See our full list of rankings and credentials.',
    keywords: 'AIMS IBS ranking, Times B-School ranking Bangalore, IIRF B-school ranking, top management college Bangalore',
    path: '/rankings-credentials-our-strenghts',
  },
  'refund-policy': {
    title: 'Refund Policy | AIMS IBS',
    description: 'Read the AIMS IBS refund and cancellation policy.',
    path: '/refund-policy',
    index: false,
  },
  'share-your-feedback': {
    title: 'Share Your Feedback | AIMS IBS',
    description: 'Share your feedback about your experience at AIMS IBS Business School in Bangalore.',
    keywords: 'AIMS IBS feedback, management college review Bangalore',
    path: '/share-your-feedback',
  },
  'value-added-programs-pedagogy': {
    title: 'Value-Added Programs & Pedagogy | AIMS IBS',
    description: 'AIMS IBS offers innovative pedagogy and value-added programs for holistic student development and career readiness.',
    keywords: 'AIMS IBS value added programs, management pedagogy Bangalore, holistic education MBA',
    path: '/value-added-programs-pedagogy',
  },
  'vision-mission': {
    title: 'Vision & Mission | AIMS IBS Business School',
    description: 'The vision and mission of AIMS IBS Business School — nurturing leaders, transforming lives through quality management education.',
    keywords: 'AIMS IBS vision mission, management college vision Bangalore, B-school mission statement',
    path: '/vision-mission',
  },
  '21-reasons': {
    title: '21 Reasons to Choose AIMS IBS | Business School Bangalore',
    description: 'Discover 21 compelling reasons why AIMS IBS is the top choice for management education in Bangalore.',
    keywords: '21 reasons AIMS IBS, why choose AIMS IBS, best business school Bangalore reasons',
    path: '/21-reasons',
  },
};

const DEFAULT_IMAGE = '/images/home/life-at-ibs-img-21.webp';

function getBaseUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? '';
  return raw.startsWith('http') ? raw.replace(/\/$/, '') : 'http://localhost:3000';
}

/* ── Fetch SEO doc from DB (ISR-cached) ───────────────────────── */
async function fetchSeoDoc(slug) {
  try {
    const res = await fetch(`${getBaseUrl()}/api/seo/${encodeURIComponent(slug)}`, {
      next: { revalidate: 3600 },
      headers: { 'x-internal': '1' },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data ?? null;
  } catch {
    return null;
  }
}

/* ── Merge DB doc with static fallback ───────────────────────── */
function merge(doc, def) {
  return {
    title: doc?.title || def.title || 'AIMS IBS',
    description: doc?.description || def.description || '',
    keywords: doc?.keywords || def.keywords || '',
    image: doc?.ogImage?.url || def.image || DEFAULT_IMAGE,
    path: doc?.canonicalPath || def.path || '/',
    index: typeof doc?.index === 'boolean' ? doc.index : (def.index ?? true),
  };
}

/* ── Public API ───────────────────────────────────────────────── */

/**
 * Returns a Next.js Metadata object for the given slug.
 * Uses DB data when available, falls back to DEFAULTS otherwise.
 *
 * @param {string} slug
 * @returns {Promise<import('next').Metadata>}
 */
export async function getSeoData(slug) {
  const def = DEFAULTS[slug] ?? { title: 'AIMS IBS', description: '', path: `/${slug}` };
  const doc = await fetchSeoDoc(slug);
  return generateSEO(merge(doc, def));
}

/**
 * Returns a JSON-LD WebPage schema object for the given slug.
 * Inject via: <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
 *
 * @param {string} slug
 * @param {{ datePublished?: string, dateModified?: string, breadcrumbs?: Array<{name:string,item:string}> }} [opts]
 * @returns {Promise<object>}
 */
export async function getJsonLd(slug, opts = {}) {
  const def = DEFAULTS[slug] ?? { title: 'AIMS IBS', description: '', path: `/${slug}` };
  const doc = await fetchSeoDoc(slug);
  const m = merge(doc, def);
  return buildJsonLd({ ...m, ...opts });
}
