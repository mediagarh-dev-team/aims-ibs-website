/**
 * /api/blogs/recent
 *
 * GET — fetch the 3 most recent published blogs
 * Public — no auth required.
 */

import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';
import BlogCategory from '@/models/BlogCategory'; // required so Mongoose registers schema before populate()
import { successResponse, errorResponse } from '@/lib/apiResponse';

export async function GET() {
  try {
    await connectDB();

    const blogs = await Blog.find({ isPublished: true })
      .populate('categories', 'name slug')
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(3)
      .select('-content')
      .lean();

    return successResponse(blogs, 'Recent blogs fetched');
  } catch (err) {
    console.error('[GET /api/blogs/recent]', err);
    return errorResponse('Internal server error', 500);
  }
}
