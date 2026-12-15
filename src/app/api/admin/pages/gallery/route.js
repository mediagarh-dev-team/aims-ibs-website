/**
 * /api/admin/pages/gallery
 *
 * GET   — fetch gallery doc (creates default if none)
 * PATCH — update one section at a time
 *         Body: { section: "banner" | "heading" | "categories" | "isPublished", data }
 */

import { connectDB }    from '@/lib/mongodb';
import GalleryPage      from '@/models/GalleryPage';
import { withAuth }     from '@/middleware/withAuth';
import { successResponse, errorResponse } from '@/lib/apiResponse';

const ALLOWED_SECTIONS = ['banner', 'heading', 'categories', 'isPublished'];

export const GET = withAuth(async () => {
  try {
    await connectDB();
    let doc = await GalleryPage.findOne({ _key: 'gallery' }).lean();
    if (!doc) {
      doc = await GalleryPage.create({ _key: 'gallery' });
      doc = doc.toObject();
    }
    return successResponse(doc, 'Gallery content fetched');
  } catch (err) {
    console.error('[GET /api/admin/pages/gallery]', err);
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

    const doc = await GalleryPage.findOneAndUpdate(
      { _key: 'gallery' },
      { $set: { [section]: data } },
      { upsert: true, new: true, runValidators: true }
    ).lean();

    return successResponse(
      { [section]: doc[section], updatedAt: doc.updatedAt },
      `Section "${section}" saved`
    );
  } catch (err) {
    console.error('[PATCH /api/admin/pages/gallery]', err);
    return errorResponse('Internal server error', 500);
  }
});
