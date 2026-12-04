/**
 * /api/admin/pages/faculty
 *
 * GET   — fetch current page content
 * PATCH — update one section at a time, or toggle isPublished
 *         Body: { section: "banner", data: { ... } }
 *           OR: { section: "isPublished", data: true }
 */

import { connectDB } from '@/lib/mongodb';
import mongoose from 'mongoose';
import { withAuth } from '@/middleware/withAuth';
import { successResponse, errorResponse } from '@/lib/apiResponse';

const ALLOWED_SECTIONS = [
  'banner',
  'coreFaculty',
  'internationalFaculty',
  'isPublished',
];

/* ── GET ─────────────────────────────────────────────────────── */
export const GET = withAuth(async () => {
  try {
    await connectDB();

    const doc = await mongoose.connection.db
      .collection('facultypages')
      .findOne({ _key: 'faculty' });

    if (!doc) {
      return errorResponse('Faculty page not found. Run: npm run seed:faculty', 404);
    }

    return successResponse(doc, 'Faculty page content fetched');
  } catch (err) {
    console.error('[GET /api/admin/pages/faculty]', err);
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

    const result = await mongoose.connection.db
      .collection('facultypages')
      .findOneAndUpdate(
        { _key: 'faculty' },
        { $set: { [section]: data, updatedAt: new Date() } },
        { returnDocument: 'after' }
      );

    if (!result) {
      return errorResponse('Faculty page not found', 404);
    }

    return successResponse(
      { [section]: result[section], updatedAt: result.updatedAt },
      `Section "${section}" saved`
    );
  } catch (err) {
    console.error('[PATCH /api/admin/pages/faculty]', err);
    return errorResponse('Internal server error', 500);
  }
});
