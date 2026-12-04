/**
 * GET /api/pages/faculty
 *
 * Public endpoint — returns Faculty page content from DB.
 */

import { connectDB } from '@/lib/mongodb';
import mongoose from 'mongoose';
import { successResponse, errorResponse } from '@/lib/apiResponse';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();

    // Direct MongoDB query to bypass Mongoose schema/caching issues
    const doc = await mongoose.connection.db
      .collection('facultypages')
      .findOne({ _key: 'faculty' });

    return successResponse(doc ?? null, doc ? 'Page content fetched' : 'No document found');
  } catch (err) {
    console.error('[GET /api/pages/faculty]', err);
    return errorResponse('Internal server error', 500);
  }
}
