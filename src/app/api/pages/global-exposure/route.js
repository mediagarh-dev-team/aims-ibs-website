/**
 * GET /api/pages/global-exposure — public, returns doc (or null).
 */

import { connectDB }      from '@/lib/mongodb';
import GlobalExposurePage from '@/models/GlobalExposurePage';
import { successResponse, errorResponse } from '@/lib/apiResponse';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();
    const doc = await GlobalExposurePage.findOne({ _key: 'global-exposure' }, { _key: 0, __v: 0 }).lean();
    return successResponse(doc ?? null, doc ? 'Global Exposure content fetched' : 'No document found');
  } catch (err) {
    console.error('[GET /api/pages/global-exposure]', err);
    return errorResponse('Internal server error', 500);
  }
}
