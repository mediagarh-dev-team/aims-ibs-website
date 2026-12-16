/**
 * /api/admin/pages/global-exposure
 *
 * GET   — fetch doc (creates default if none)
 * PATCH — { section, data } where section ∈ banner | journey | exchange |
 *         credentials | associations | isPublished
 */

import { connectDB }           from '@/lib/mongodb';
import GlobalExposurePage      from '@/models/GlobalExposurePage';
import { withAuth }            from '@/middleware/withAuth';
import { successResponse, errorResponse } from '@/lib/apiResponse';

const ALLOWED_SECTIONS = ['banner', 'journey', 'exchange', 'credentials', 'associations', 'isPublished'];

export const GET = withAuth(async () => {
  try {
    await connectDB();
    let doc = await GlobalExposurePage.findOne({ _key: 'global-exposure' }).lean();
    if (!doc) {
      doc = await GlobalExposurePage.create({ _key: 'global-exposure' });
      doc = doc.toObject();
    }
    return successResponse(doc, 'Global Exposure content fetched');
  } catch (err) {
    console.error('[GET /api/admin/pages/global-exposure]', err);
    return errorResponse('Internal server error', 500);
  }
});

export const PATCH = withAuth(async (req) => {
  try {
    const { section, data } = await req.json();
    if (!section || !ALLOWED_SECTIONS.includes(section)) {
      return errorResponse(`Invalid section. Allowed: ${ALLOWED_SECTIONS.join(', ')}`, 400);
    }
    if (data === undefined) return errorResponse('data is required', 400);

    await connectDB();
    const doc = await GlobalExposurePage.findOneAndUpdate(
      { _key: 'global-exposure' },
      { $set: { [section]: data } },
      { upsert: true, new: true, runValidators: true }
    ).lean();

    return successResponse({ [section]: doc[section], updatedAt: doc.updatedAt }, `Section "${section}" saved`);
  } catch (err) {
    console.error('[PATCH /api/admin/pages/global-exposure]', err);
    return errorResponse('Internal server error', 500);
  }
});
