/**
 * /api/admin/pages/aims-ibs-family
 *
 * GET   — fetch current page content (creates default doc if none exists)
 * PATCH — update one section at a time, or toggle isPublished
 *         Body: { section: "banner", data: { ... } }
 *           OR: { section: "isPublished", data: true }
 */

import { connectDB }         from '@/lib/mongodb';
import AimsIBSFamilyPage     from '@/models/AimsIBSFamilyPage';
import { withAuth }          from '@/middleware/withAuth';
import { successResponse, errorResponse } from '@/lib/apiResponse';

const ALLOWED_SECTIONS = [
  'banner',
  'welcomeFamily',
  'visionaries',
  'isPublished',
];

/* ── GET ─────────────────────────────────────────────────────── */
export const GET = withAuth(async () => {
  try {
    await connectDB();
    let doc = await AimsIBSFamilyPage.findOne({ _key: 'aims-ibs-family' }).lean();
    if (!doc) {
      doc = await AimsIBSFamilyPage.create({ _key: 'aims-ibs-family' });
      doc = doc.toObject();
    }
    return successResponse(doc, 'AIMS IBS Family page content fetched');
  } catch (err) {
    console.error('[GET /api/admin/pages/aims-ibs-family]', err);
    return errorResponse('Internal server error', 500);
  }
});

/* ── PATCH — save one section ────────────────────────────────── */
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

    const doc = await AimsIBSFamilyPage.findOneAndUpdate(
      { _key: 'aims-ibs-family' },
      { $set: { [section]: data } },
      { upsert: true, new: true, runValidators: true }
    ).lean();

    return successResponse(
      { [section]: doc[section], updatedAt: doc.updatedAt },
      `Section "${section}" saved`
    );
  } catch (err) {
    console.error('[PATCH /api/admin/pages/aims-ibs-family]', err);
    return errorResponse('Internal server error', 500);
  }
});
