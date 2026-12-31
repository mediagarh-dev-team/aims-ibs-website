/**
 * /api/admin/blogs
 *
 * GET  — list all blogs with pagination and search
 *         ?page=1&limit=20&search=keyword
 * POST — create a new blog
 *
 * Protected with JWT withAuth.
 */

import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';
import BlogCategory from '@/models/BlogCategory'; // must be imported so Mongoose registers the schema before populate()
import { withAuth } from '@/middleware/withAuth';
import { successResponse, errorResponse } from '@/lib/apiResponse';

export const GET = withAuth(async (req) => {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const limit = Math.min(100, parseInt(searchParams.get('limit') || '20', 10));
    const search = searchParams.get('search')?.trim();

    const filter = {};
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
      ];
    }

    const [blogs, total] = await Promise.all([
      Blog.find(filter)
        .populate('categories', 'name slug')
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .select('-content') // omit large HTML from list
        .lean(),
      Blog.countDocuments(filter),
    ]);

    return successResponse({ blogs, total, page, limit }, 'Blogs fetched');
  } catch (err) {
    console.error('[GET /api/admin/blogs]', err);
    return errorResponse('Internal server error', 500);
  }
});

export const POST = withAuth(async (req) => {
  try {
    await connectDB();
    const body = await req.json();

    if (!body.title?.trim()) return errorResponse('Title is required', 400);
    if (!body.slug?.trim()) return errorResponse('Slug is required', 400);

    if (body.isPublished && !body.publishedAt) {
      body.publishedAt = new Date();
    }

    const blog = await Blog.create(body);
    const populated = await Blog.findById(blog._id).populate('categories', 'name slug').lean();

    return successResponse(populated, 'Blog created', 201);
  } catch (err) {
    if (err.code === 11000) {
      return errorResponse('A blog with that slug already exists', 409);
    }
    console.error('[POST /api/admin/blogs]', err);
    return errorResponse('Internal server error', 500);
  }
});
