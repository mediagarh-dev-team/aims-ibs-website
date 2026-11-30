/**
 * GET /api/seo
 *
 * Public, cacheable bulk endpoint.
 * Returns ALL active SEO documents as a slug-keyed map.
 * Useful for sitemaps, pre-fetching, or batch reads.
 *
 * Response shape:
 *   { success: true, data: { "home": { title, description, ... }, "faq": { ... } } }
 */

import { connectDB }   from '@/lib/mongodb';
import PageSeo         from '@/models/PageSeo';
import { successResponse, errorResponse } from '@/lib/apiResponse';

export const dynamic = 'force-dynamic';

const PROJECT = {
  slug: 1, pageName: 1, title: 1, description: 1,
  keywords: 1, ogImage: 1, canonicalPath: 1, index: 1, isActive: 1,
};

export async function GET() {
  try {
    await connectDB();

    const docs = await PageSeo.find({ isActive: true }, PROJECT).lean();

    // Convert array → slug-keyed map for O(1) lookup on client
    const map = Object.fromEntries(docs.map((d) => [d.slug, d]));

    return successResponse(map, `${docs.length} SEO document(s) fetched`);
  } catch (err) {
    console.error('[GET /api/seo]', err);
    return errorResponse('Internal server error', 500);
  }
}
