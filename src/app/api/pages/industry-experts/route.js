/**
 * /api/pages/industry-experts
 *
 * GET — public fetch of Industry Experts page content (only if published).
 *       In development, unpublished content is also returned.
 */

import { connectDB } from '@/lib/mongodb';
import IndustryExpertsPage from '@/models/IndustryExpertsPage';
import { successResponse, errorResponse } from '@/lib/apiResponse';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();

    const isDev = process.env.NODE_ENV === 'development';
    const query = isDev
      ? { _key: 'industry-experts' }
      : { _key: 'industry-experts', isPublished: true };

    const doc = await IndustryExpertsPage.findOne(query)
      .select('-_id -__v -createdAt -updatedAt')
      .lean();

    if (!doc) {
      return errorResponse('Industry Experts page not found or not published', 404);
    }

    return successResponse(doc, 'Industry Experts page content fetched');
  } catch (err) {
    console.error('[GET /api/pages/industry-experts]', err);
    return errorResponse('Internal server error', 500);
  }
}
