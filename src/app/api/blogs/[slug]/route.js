/**
 * /api/blogs/[slug]
 *
 * GET — fetch a single published blog by slug (full content)
 * Public — no auth required.
 */

import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';
import '@/models/BlogCategory'; // register schema so populate('categories') works
import { successResponse, errorResponse } from '@/lib/apiResponse';

export async function GET(req, context) {
  try {
    await connectDB();
    const { slug } = await context.params;

    const blog = await Blog.findOne({ slug, isPublished: true })
      .populate('categories', 'name slug')
      .lean();

    if (!blog) return errorResponse('Blog not found', 404);

    return successResponse(blog, 'Blog fetched');
  } catch (err) {
    console.error('[GET /api/blogs/[slug]]', err);
    return errorResponse('Internal server error', 500);
  }
}
