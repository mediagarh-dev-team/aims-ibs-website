/**
 * GET /api/admin/dashboard
 *
 * Returns basic content stats for the admin dashboard.
 * Protected — requires Bearer token.
 */

import { connectDB } from '@/lib/mongodb';
import mongoose from 'mongoose';
import { withAuth } from '@/middleware/withAuth';
import { successResponse, errorResponse } from '@/lib/apiResponse';

export const GET = withAuth(async () => {
  try {
    await connectDB();
    const db = mongoose.connection.db;

    const [totalPages, homepageUpdated, facultyUpdated, familyUpdated] =
      await Promise.all([
        // Count distinct managed page documents
        db.collection('homepages').countDocuments(),
        db.collection('homepages').findOne({}, { projection: { updatedAt: 1 } }),
        db.collection('facultypages').findOne({ _key: 'faculty' }, { projection: { updatedAt: 1 } }),
        db.collection('aimsibsfamilypages').findOne({}, { projection: { updatedAt: 1 } }),
      ]);

    return successResponse({
      totalPages,
      lastUpdated: {
        home: homepageUpdated?.updatedAt ?? null,
        faculty: facultyUpdated?.updatedAt ?? null,
        family: familyUpdated?.updatedAt ?? null,
      },
    });
  } catch (err) {
    console.error('[GET /api/admin/dashboard]', err);
    return errorResponse('Internal server error', 500);
  }
});
