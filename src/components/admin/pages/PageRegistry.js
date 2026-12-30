/**
 * PageRegistry.js
 *
 * Single source of truth for every CMS-managed page in the admin.
 *
 * Each entry:
 *   slug   — frontend route slug (also used as DB _key)
 *   title  — display name in the admin
 *   href   — admin editor route (null = editor not built yet)
 *   status — 'live'    → editor exists, fully dynamic
 *            'pending' → page exists on frontend, editor not built yet
 */

export const PAGE_REGISTRY = [
  {
    slug: 'global-exposure',
    title: 'Global Exposure',
    description: 'Journey, exchange trips, credentials and international associations.',
    href: '/admin/pages/global-exposure',
    status: 'live',
  },
  {
    slug: 'gallery',
    title: 'Gallery',
    description: 'Campus life gallery — categories and images.',
    href: '/admin/pages/gallery',
    status: 'live',
  },
  {
    slug: 'aims-ibs-family',
    title: 'AIMS IBS Family',
    description: 'Banner, welcome section and visionaries (leadership team).',
    href: '/admin/pages/aims-ibs-family',
    status: 'live',
  },
  {
    slug: 'faculty',
    title: 'Faculty',
    description: 'Banner, core faculty members and international faculty.',
    href: '/admin/pages/faculty',
    status: 'live',
  },
  {
    slug: 'experiential-learning',
    title: 'Experiential Learning',
    description: 'Industrial visits, case-o-mania, live presentations and adventure trips.',
    href: '/admin/pages/experiential-learning',
    status: 'live',
  },
  {
    slug: 'industry-experts',
    title: 'Mentoring by Industry Experts',
    description: 'Banner, key objectives, mentor panel and mentoring sessions.',
    href: '/admin/pages/industry-experts',
    status: 'live',
  },
  {
    slug: 'vision-mission',
    title: 'Vision & Mission',
    description: 'Institute vision, mission and values.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'admission-process',
    title: 'Admission Process',
    description: 'Steps, eligibility and application flow.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'placement-statistics',
    title: 'Placement Statistics',
    description: 'Placement numbers, charts and reports.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'rankings-credentials-our-strenghts',
    title: 'Rankings & Credentials',
    description: 'Rankings, awards and institute strengths.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'accreditations-affiliations',
    title: 'Accreditations & Affiliations',
    description: 'Accreditation bodies and university affiliations.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'experience-aims-ibs',
    title: 'Experience AIMS IBS',
    description: 'Campus experience and student life highlights.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'industry-knowledge-partners',
    title: 'Global Collaborations',
    description: 'Knowledge partners and international tie-ups.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'industry-relevant-certifications',
    title: 'Certifications',
    description: 'Industry-relevant certifications offered.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'proud-batches',
    title: 'Proud Batches',
    description: 'Alumni batches and their journeys.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'mba-induction-program',
    title: 'MBA Induction',
    description: 'Induction program schedule and details.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'our-360-degree-training-approach',
    title: '360° Training',
    description: 'The 360-degree training approach breakdown.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'education-loan-support',
    title: 'Education Loan',
    description: 'Loan support and partner banks.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'downloads-resources',
    title: 'Downloads',
    description: 'Brochures, handbooks and downloadable resources.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'faq',
    title: 'FAQ',
    description: 'Frequently asked questions.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'share-your-feedback',
    title: 'Share Feedback',
    description: 'Feedback form and contact info.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'loa-eoa',
    title: 'LOA & EOA',
    description: 'Letters of approval and extension of approval.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'value-added-programs-pedagogy',
    title: 'Value Added Programs',
    description: 'Value-added programs and pedagogy.',
    href: null,
    status: 'pending',
  },
  {
    slug: '21-reasons',
    title: '21 Reasons',
    description: 'The 21 reasons to choose AIMS IBS.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    description: 'Privacy policy content.',
    href: null,
    status: 'pending',
  },
  {
    slug: 'refund-policy',
    title: 'Refund Policy',
    description: 'Refund policy content.',
    href: null,
    status: 'pending',
  },
];
