/**
 * GET /api/pages/aims-ibs-family
 *
 * Public endpoint — returns AIMS IBS Family page content from DB.
 * Always returns data when a document exists regardless of isPublished,
 * so the frontend always renders DB content. isPublished is used only
 * as a "ready to go live" flag visible in the admin, not as a content gate.
 */

import { connectDB } from '@/lib/mongodb';
import AimsIBSFamilyPage from '@/models/AimsIBSFamilyPage';
import { successResponse, errorResponse } from '@/lib/apiResponse';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();

    const doc = await AimsIBSFamilyPage.findOne(
      { _key: 'aims-ibs-family' },
      { _key: 0, __v: 0 }
    ).lean();

    return successResponse(doc ?? null, doc ? 'Page content fetched' : 'No document found');
  } catch (err) {
    console.error('[GET /api/pages/aims-ibs-family]', err);
    return errorResponse('Internal server error', 500);
  }
}
