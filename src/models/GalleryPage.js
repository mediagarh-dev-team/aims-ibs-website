/**
 * GalleryPage.js — Mongoose model for the Gallery page CMS content
 *
 * Singleton doc (_key: "gallery").
 * banner     — hero banner (image, heading lines, description, CTAs)
 * heading    — section heading (light/bold + subtext)
 * categories — ordered list of gallery categories, each with its images
 */

import mongoose, { Schema, models } from 'mongoose';

const ImageFieldSchema = new Schema(
  {
    url:      { type: String, default: '' },
    publicId: { type: String, default: '' },
    alt:      { type: String, default: '' },
  },
  { _id: false }
);

const BannerSchema = new Schema(
  {
    image:             ImageFieldSchema,
    position:          { type: String, default: 'left' },
    lineOne:           { type: String, default: 'AIMS IBS' },
    lineTwo:           { type: String, default: '<b>Gallery</b>' },
    description:       { type: String, default: 'Relive the moments that made our journey special.' },
    primaryCtaLabel:   { type: String, default: 'Join Today' },
    primaryCtaHref:    { type: String, default: '/apply-now' },
    secondaryCtaLabel:{ type: String, default: 'Download Handbook' },
    secondaryCtaHref: { type: String, default: '/handbook.pdf' },
  },
  { _id: false }
);

const HeadingSchema = new Schema(
  {
    headingLight: { type: String, default: 'Life at ' },
    headingBold:  { type: String, default: 'AIMS IBS' },
    subtext:      { type: String, default: '' },
  },
  { _id: false }
);

const GalleryCategorySchema = new Schema(
  {
    name:   { type: String, required: true },
    slug:   { type: String, required: true },
    images: { type: [ImageFieldSchema], default: () => [] },
  },
  { _id: false }
);

const GalleryPageSchema = new Schema(
  {
    _key:        { type: String, default: 'gallery', index: true, unique: true },
    isPublished: { type: Boolean, default: false },
    banner:      { type: BannerSchema, default: () => ({}) },
    heading:     { type: HeadingSchema, default: () => ({}) },
    categories:  { type: [GalleryCategorySchema], default: () => [] },
  },
  { timestamps: true }
);

export default models.GalleryPage ||
  mongoose.model('GalleryPage', GalleryPageSchema, 'gallerypages');
