/**
 * GET /api/pages/aims-ibs-family
 *
 * Public endpoint (no auth) — returns published AIMS IBS Family page content.
 * Returns null data when the page is not yet published.
 */

import { connectDB }         from '@/lib/mongodb';
import AimsIBSFamilyPage     from '@/models/AimsIBSFamilyPage';
import { successResponse, errorResponse } from '@/lib/apiResponse';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();

    const doc = await AimsIBSFamilyPage.findOne(
      { _key: 'aims-ibs-family', isPublished: true },
      { _key: 0, __v: 0 }
    ).lean();

    if (!doc) {
      return successResponse(null, 'AIMS IBS Family page not published yet');
    }

    return successResponse(doc, 'AIMS IBS Family page content fetched');
  } catch (err) {
    console.error('[GET /api/pages/aims-ibs-family]', err);
    return errorResponse('Internal server error', 500);
  }
}
