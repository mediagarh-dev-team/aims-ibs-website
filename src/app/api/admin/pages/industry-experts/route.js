/**
 * /api/admin/pages/industry-experts
 *
 * GET   — fetch the page doc (creates default if none exists)
 * PATCH — update one section at a time
 *         Body: { section: "banner" | "keyObjectives" | "mentorPanel" | "mentoringSessions" | "isPublished", data }
 */

import { connectDB } from '@/lib/mongodb';
import IndustryExpertsPage from '@/models/IndustryExpertsPage';
import { withAuth } from '@/middleware/withAuth';
import { successResponse, errorResponse } from '@/lib/apiResponse';

const ALLOWED_SECTIONS = [
  'banner',
  'keyObjectives',
  'mentorPanel',
  'mentoringSessions',
  'isPublished',
];

const DEFAULT_DOC = {
  _key: 'industry-experts',
  isPublished: false,
  banner: {
    image: { url: '', publicId: '', alt: 'Mentoring by Industry Experts' },
    position: 'left',
    lineOne: 'Learn, Connect, and Grow',
    lineTwo: 'with <b>Industry Experts</b>',
    description: 'An initiative by AIMS IBS to connect MBA students directly with seasoned corporate leaders and domain practitioners.',
    primaryCtaLabel: 'Join Today',
    primaryCtaHref: '/apply-now',
    secondaryCtaLabel: 'Download Handbook',
    secondaryCtaHref: '/handbook.pdf',
  },
  keyObjectives: {
    headingLight: 'Key Objectives &',
    headingBold: 'Student Takeaways',
    items: [
      { no: '01', title: 'Bridge Academia and Industry', desc: 'Translate theoretical frameworks into real-world business decisions.' },
      { no: '02', title: 'Specialization-Aligned Guidance', desc: 'Receive tailored mentorship mapped directly to your chosen MBA track.' },
      { no: '03', title: 'Career Readiness & Leadership', desc: 'Build professional competencies, interview confidence, and workplace clarity before graduation.' },
      { no: '04', title: 'Continuous Expert Interaction', desc: 'Engage in interactive sessions, live problem-solving, and open Q&A with active practitioners.' },
    ],
  },
  mentorPanel: {
    headingLight: 'Our Distinguished',
    headingBold: 'Industry Mentor Panel',
    mentors: [],
  },
  mentoringSessions: {
    headingLight: 'Industry Mentoring',
    headingBold: 'Sessions',
    sessionLabel: 'Session 1 | 8th August, 2026',
    sessions: [],
  },
};

export const GET = withAuth(async () => {
  try {
    await connectDB();
    let doc = await IndustryExpertsPage.findOne({ _key: 'industry-experts' }).lean();
    if (!doc) {
      doc = await IndustryExpertsPage.create(DEFAULT_DOC);
      doc = doc.toObject();
    }
    return successResponse(doc, 'Industry Experts page content fetched');
  } catch (err) {
    console.error('[GET /api/admin/pages/industry-experts]', err);
    return errorResponse('Internal server error', 500);
  }
});

export const PATCH = withAuth(async (req) => {
  try {
    const { section, data } = await req.json();

    if (!section || !ALLOWED_SECTIONS.includes(section)) {
      return errorResponse(`Invalid section. Allowed: ${ALLOWED_SECTIONS.join(', ')}`, 400);
    }
    if (data === undefined) {
      return errorResponse('data is required', 400);
    }

    await connectDB();

    const doc = await IndustryExpertsPage.findOneAndUpdate(
      { _key: 'industry-experts' },
      { $set: { [section]: data } },
      { upsert: true, new: true, runValidators: true },
    ).lean();

    return successResponse(
      { [section]: doc[section], updatedAt: doc.updatedAt },
      `Section "${section}" saved`,
    );
  } catch (err) {
    console.error('[PATCH /api/admin/pages/industry-experts]', err);
    return errorResponse('Internal server error', 500);
  }
});
