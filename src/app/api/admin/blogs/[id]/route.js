/**
 * /api/admin/blogs/[id]
 *
 * GET    — fetch single blog (full content)
 * PUT    — full update (replace all fields)
 * DELETE — delete blog
 *
 * Protected with JWT withAuth.
 */

import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';
import BlogCategory from '@/models/BlogCategory'; // required so Mongoose registers the schema before populate()
import { withAuth } from '@/middleware/withAuth';
import { successResponse, errorResponse } from '@/lib/apiResponse';

export const GET = withAuth(async (req, context) => {
  try {
    await connectDB();
    const { id } = await context.params;

    const blog = await Blog.findById(id).populate('categories', 'name slug').lean();
    if (!blog) return errorResponse('Blog not found', 404);

    return successResponse(blog, 'Blog fetched');
  } catch (err) {
    console.error('[GET /api/admin/blogs/[id]]', err);
    return errorResponse('Internal server error', 500);
  }
});

export const PUT = withAuth(async (req, context) => {
  try {
    await connectDB();
    const { id } = await context.params;
    const body = await req.json();

    if (!body.title?.trim()) return errorResponse('Title is required', 400);
    if (!body.slug?.trim()) return errorResponse('Slug is required', 400);

    // Set publishedAt when first publishing
    const existing = await Blog.findById(id).lean();
    if (!existing) return errorResponse('Blog not found', 404);

    if (body.isPublished && !existing.publishedAt && !body.publishedAt) {
      body.publishedAt = new Date();
    }

    const blog = await Blog.findByIdAndUpdate(id, body, { new: true, runValidators: true })
      .populate('categories', 'name slug')
      .lean();

    if (!blog) return errorResponse('Blog not found', 404);

    return successResponse(blog, 'Blog updated');
  } catch (err) {
    if (err.code === 11000) {
      return errorResponse('A blog with that slug already exists', 409);
    }
    console.error('[PUT /api/admin/blogs/[id]]', err);
    return errorResponse('Internal server error', 500);
  }
});

export const DELETE = withAuth(async (req, context) => {
  try {
    await connectDB();
    const { id } = await context.params;

    const blog = await Blog.findByIdAndDelete(id).lean();
    if (!blog) return errorResponse('Blog not found', 404);

    return successResponse(null, 'Blog deleted');
  } catch (err) {
    console.error('[DELETE /api/admin/blogs/[id]]', err);
    return errorResponse('Internal server error', 500);
  }
});
