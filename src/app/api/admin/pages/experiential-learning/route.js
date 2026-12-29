/**
 * /api/admin/pages/experiential-learning
 *
 * GET   — fetch experiential learning doc (creates default if none)
 * PATCH — update one section at a time
 *         Body: { section: "banner" | "industrialVisits" | "caseOMania" | "livePresentations" | "adventureTrip" | "isPublished", data }
 */

import { connectDB } from '@/lib/mongodb';
import ExperientialLearningPage from '@/models/ExperientialLearningPage';
import { withAuth } from '@/middleware/withAuth';
import { successResponse, errorResponse } from '@/lib/apiResponse';

const ALLOWED_SECTIONS = ['banner', 'industrialVisits', 'caseOMania', 'livePresentations', 'adventureTrip', 'isPublished'];

export const GET = withAuth(async () => {
  try {
    await connectDB();
    let doc = await ExperientialLearningPage.findOne({ _key: 'experiential-learning' }).lean();
    if (!doc) {
      // Create with some default data
      doc = await ExperientialLearningPage.create({
        _key: 'experiential-learning',
        isPublished: true, // Auto-publish with defaults
        banner: {
          image: { url: '/images/about-us/clus-hero-banner.webp', publicId: '', alt: 'Experiential Learning' },
          position: 'left',
          lineOne: 'Experiential <b>Learning</b>',
          description: 'Initiatives designed to bridge the gap between classroom concepts and real-world business practices for MBA students.',
          primaryCtaLabel: 'Join Today',
          primaryCtaHref: '/apply-now',
          secondaryCtaLabel: 'Download Handbook',
          secondaryCtaHref: '/handbook.pdf',
        },
        industrialVisits: {
          heading: 'Industrial <span class="font-semibold italic">Visits</span>',
          description: 'Students visit the top companies, providing first-hand exposure to real-world business operations, industry practices, organisational structures and workplace environments.',
          tabs: [],
        },
        caseOMania: {
          heading: 'Case-o-<span class="font-semibold italic">Mania</span>',
          subheading: 'AIMS IBS Modern Turnaround to Case Studies',
          description: 'An engaging case study competition that encourages students to think critically, analyse business situations and develop strategic solutions to real-world managerial challenges',
          images: [],
        },
        livePresentations: {
          heading: 'Live Project <span class="font-semibold italic">Presentations</span>',
          description: 'Students explore actual business challenges, undertake research, analyze available information and develop <span class="font-medium text-white">actionable recommendations.</span>',
          rowOne: [],
          rowTwo: [],
        },
        adventureTrip: {
          heading: 'Adventure Learning <span class="font-semibold italic">Trip</span>',
          subheading: 'Adrenaline Shot for Career Growth',
          description: 'The programme tests and develops essential qualities such as team building, endurance, consistency, hard work, smart work, adaptability and perseverance.',
          tabs: [],
        },
      });
      doc = doc.toObject();
    }
    return successResponse(doc, 'Experiential Learning content fetched');
  } catch (err) {
    console.error('[GET /api/admin/pages/experiential-learning]', err);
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

    const doc = await ExperientialLearningPage.findOneAndUpdate(
      { _key: 'experiential-learning' },
      { $set: { [section]: data } },
      { upsert: true, new: true, runValidators: true }
    ).lean();

    return successResponse(
      { [section]: doc[section], updatedAt: doc.updatedAt },
      `Section "${section}" saved`
    );
  } catch (err) {
    console.error('[PATCH /api/admin/pages/experiential-learning]', err);
    return errorResponse('Internal server error', 500);
  }
});
