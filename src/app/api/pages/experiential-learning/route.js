/**
 * /api/pages/experiential-learning
 *
 * GET — public fetch of experiential learning page content (only if published)
 */

import { connectDB } from '@/lib/mongodb';
import ExperientialLearningPage from '@/models/ExperientialLearningPage';
import { successResponse, errorResponse } from '@/lib/apiResponse';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();

    // In development, show unpublished content too
    const isDev = process.env.NODE_ENV === 'development';
    const query = isDev
      ? { _key: 'experiential-learning' }
      : { _key: 'experiential-learning', isPublished: true };

    const doc = await ExperientialLearningPage.findOne(query)
      .select('-_id -__v -createdAt -updatedAt')
      .lean();

    if (!doc) {
      return errorResponse('Experiential Learning page not found or not published', 404);
    }

    return successResponse(doc, 'Experiential Learning content fetched');
  } catch (err) {
    console.error('[GET /api/pages/experiential-learning]', err);
    return errorResponse('Internal server error', 500);
  }
}
