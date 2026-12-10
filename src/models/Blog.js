/**
 * Blog.js — Mongoose model for blog posts
 */

import mongoose, { Schema, models } from 'mongoose';

const ImageFieldSchema = new Schema(
  {
    url: { type: String, default: '' },
    publicId: { type: String, default: '' },
    alt: { type: String, default: '' },
  },
  { _id: false }
);

const FaqSchema = new Schema(
  {
    q: { type: String, default: '' },
    a: { type: String, default: '' },
  },
  { _id: false }
);

const SeoSchema = new Schema(
  {
    metaTitle: { type: String, default: '' },
    metaDescription: { type: String, default: '' },
    metaKeywords: { type: String, default: '' },
    ogImage: { type: ImageFieldSchema, default: () => ({}) },
  },
  { _id: false }
);

const BlogSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    excerpt: { type: String, default: '' },
    content: { type: String, default: '' }, // TipTap HTML
    coverImage: { type: ImageFieldSchema, default: () => ({}) },
    categories: [{ type: Schema.Types.ObjectId, ref: 'BlogCategory' }],
    tags: [{ type: String }],
    author: { type: String, default: 'Team AIMS IBS' },
    readTime: { type: String, default: '' },
    isFeatured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: false },
    publishedAt: { type: Date, default: null },
    faqs: { type: [FaqSchema], default: () => [] },
    seo: { type: SeoSchema, default: () => ({}) },
  },
  { timestamps: true }
);

// Auto-set publishedAt when isPublished flips to true
BlogSchema.pre('save', function (next) {
  if (this.isModified('isPublished') && this.isPublished && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  next();
});

BlogSchema.pre('findOneAndUpdate', function (next) {
  const update = this.getUpdate();
  if (update && update.isPublished === true && !update.publishedAt) {
    update.publishedAt = new Date();
  }
  next();
});

export default models.Blog || mongoose.model('Blog', BlogSchema);
