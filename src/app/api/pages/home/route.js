/**
 * GET /api/pages/home
 *
 * Public endpoint — returns home page content from DB.
 * Always returns data when a document exists regardless of isPublished.
 * isPublished is an admin-visible status flag, not a content gate.
 */

import { connectDB } from '@/lib/mongodb';
import HomePage from '@/models/HomePage';
import { successResponse, errorResponse } from '@/lib/apiResponse';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();

    const doc = await HomePage.findOne(
      { _key: 'home' },
      { _key: 0, __v: 0 }
    ).lean();

    return successResponse(doc ?? null, doc ? 'Home page content fetched' : 'No document found');
  } catch (err) {
    console.error('[GET /api/pages/home]', err);
    return errorResponse('Internal server error', 500);
  }
}
