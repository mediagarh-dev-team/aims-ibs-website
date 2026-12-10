/**
 * /api/blogs
 *
 * GET — list published blogs
 *   ?category=slug  filter by category slug
 *   ?page=1
 *   ?limit=12
 *
 * Returns { blogs, total, categories }
 * Public — no auth required.
 */

import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';
import BlogCategory from '@/models/BlogCategory';
import { successResponse, errorResponse } from '@/lib/apiResponse';

export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const limit = Math.min(50, parseInt(searchParams.get('limit') || '12', 10));
    const categorySlug = searchParams.get('category')?.trim();

    const filter = { isPublished: true };

    if (categorySlug) {
      const cat = await BlogCategory.findOne({ slug: categorySlug }).lean();
      if (cat) {
        filter.categories = cat._id;
      } else {
        // Unknown category — return empty
        const categories = await BlogCategory.find({ isActive: true }).sort({ name: 1 }).lean();
        return successResponse({ blogs: [], total: 0, categories }, 'No blogs found');
      }
    }

    const [blogs, total, categories] = await Promise.all([
      Blog.find(filter)
        .populate('categories', 'name slug')
        .sort({ publishedAt: -1, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .select('-content')
        .lean(),
      Blog.countDocuments(filter),
      BlogCategory.find({ isActive: true }).sort({ name: 1 }).lean(),
    ]);

    return successResponse({ blogs, total, categories }, 'Blogs fetched');
  } catch (err) {
    console.error('[GET /api/blogs]', err);
    return errorResponse('Internal server error', 500);
  }
}
