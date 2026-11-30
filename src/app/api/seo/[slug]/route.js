/**
 * GET /api/seo/[slug]
 *
 * Public, cacheable single-page SEO endpoint.
 * Returns the SEO document for a given page slug.
 * Returns 200 with null data when the slug has no document
 * (caller falls back to its own static defaults).
 */

import { connectDB } from '@/lib/mongodb';
import PageSeo from '@/models/PageSeo';
import { successResponse, errorResponse } from '@/lib/apiResponse';

export const dynamic = 'force-dynamic';

const PROJECT = {
  slug: 1, pageName: 1, title: 1, description: 1,
  keywords: 1, ogImage: 1, canonicalPath: 1, index: 1, isActive: 1,
};

export async function GET(_req, { params }) {
  try {
    const { slug } = await params;
    if (!slug) return errorResponse('Slug is required', 400);

    await connectDB();

    const doc = await PageSeo.findOne(
      { slug: slug.toLowerCase(), isActive: true },
      PROJECT
    ).lean();

    return successResponse(doc ?? null, doc ? 'SEO data fetched' : 'No SEO data for this slug');
  } catch (err) {
    console.error('[GET /api/seo/[slug]]', err);
    return errorResponse('Internal server error', 500);
  }
}
