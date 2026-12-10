/**
 * /api/admin/blogs/categories/[id]
 *
 * PATCH  — update a category (name, slug, description, isActive)
 * DELETE — delete a category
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

export const PATCH = withAuth(async (req, context) => {
  try {
    await connectDB();
    const { id } = await context.params;
    const body = await req.json();

    const update = {};
    if (body.name !== undefined) {
      update.name = body.name.trim();
      update.slug = body.slug?.trim() || slugify(body.name);
    }
    if (body.slug !== undefined) update.slug = body.slug.trim();
    if (body.description !== undefined) update.description = body.description;
    if (body.isActive !== undefined) update.isActive = body.isActive;

    const category = await BlogCategory.findByIdAndUpdate(id, update, { new: true, runValidators: true }).lean();

    if (!category) return errorResponse('Category not found', 404);

    return successResponse(category, 'Category updated');
  } catch (err) {
    if (err.code === 11000) {
      return errorResponse('A category with that name or slug already exists', 409);
    }
    console.error('[PATCH /api/admin/blogs/categories/[id]]', err);
    return errorResponse('Internal server error', 500);
  }
});

export const DELETE = withAuth(async (req, context) => {
  try {
    await connectDB();
    const { id } = await context.params;

    const category = await BlogCategory.findByIdAndDelete(id).lean();
    if (!category) return errorResponse('Category not found', 404);

    return successResponse(null, 'Category deleted');
  } catch (err) {
    console.error('[DELETE /api/admin/blogs/categories/[id]]', err);
    return errorResponse('Internal server error', 500);
  }
});
