/**
 * GET /api/pages/gallery — public, returns gallery doc (or null).
 */

import { connectDB }    from '@/lib/mongodb';
import GalleryPage      from '@/models/GalleryPage';
import { successResponse, errorResponse } from '@/lib/apiResponse';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();
    const doc = await GalleryPage.findOne({ _key: 'gallery' }, { _key: 0, __v: 0 }).lean();
    return successResponse(doc ?? null, doc ? 'Gallery content fetched' : 'No document found');
  } catch (err) {
    console.error('[GET /api/pages/gallery]', err);
    return errorResponse('Internal server error', 500);
  }
}
