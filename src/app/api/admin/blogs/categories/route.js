/**
 * /api/admin/blogs/categories
 *
 * GET  — list all categories
 * POST — create a new category
 *
 * Protected with JWT withAuth.
 */

import { connectDB } from '@/lib/mongodb';
import BlogCategory from '@/models/BlogCategory';
import { withAuth } from '@/middleware/withAuth';
import { successResponse, errorResponse } from '@/lib/apiResponse';

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/--+/g, '-');
}

export const GET = withAuth(async () => {
  try {
    await connectDB();
    const categories = await BlogCategory.find().sort({ name: 1 }).lean();
    return successResponse(categories, 'Categories fetched');
  } catch (err) {
    console.error('[GET /api/admin/blogs/categories]', err);
    return errorResponse('Internal server error', 500);
  }
});

export const POST = withAuth(async (req) => {
  try {
    await connectDB();
    const body = await req.json();
    const { name, description } = body;

    if (!name?.trim()) {
      return errorResponse('Name is required', 400);
    }

    const slug = slugify(name);

    const category = await BlogCategory.create({
      name: name.trim(),
      slug,
      description: description?.trim() || '',
    });

    return successResponse(category.toObject(), 'Category created', 201);
  } catch (err) {
    if (err.code === 11000) {
      return errorResponse('A category with that name or slug already exists', 409);
    }
    console.error('[POST /api/admin/blogs/categories]', err);
    return errorResponse('Internal server error', 500);
  }
});
