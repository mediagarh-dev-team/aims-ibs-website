/**
 * FacultyPage.js — Mongoose model for the Faculty page CMS content
 *
 * Singleton document (_key: "faculty").
 * Sections: banner, coreFaculty, internationalFaculty
 */

import mongoose, { Schema, models } from 'mongoose';

/* ─── Shared sub-schema ──────────────────────────────────────── */

const ImageFieldSchema = new Schema(
  {
    url: { type: String, default: '' },
    publicId: { type: String, default: '' },
    alt: { type: String, default: '' },
  },
  { _id: false }
);

/* ─── Banner section ─────────────────────────────────────────── */

const BannerSchema = new Schema(
  {
    image: ImageFieldSchema,
    position: { type: String, default: 'left' },
    lineOne: { type: String, default: 'Meet Our Esteemed' },
    lineTwo: { type: String, default: '<b>Faculty</b>' },
    description: { type: String, default: '' },
    primaryCtaLabel: { type: String, default: 'Join Today' },
    primaryCtaHref: { type: String, default: '/apply-now' },
    secondaryCtaLabel: { type: String, default: 'Download Handbook' },
    secondaryCtaHref: { type: String, default: '/handbook.pdf' },
  },
  { _id: false }
);

/* ─── Core Faculty member schema ─────────────────────────────── */

const CoreFacultyMemberSchema = new Schema(
  {
    name: { type: String, default: '' },
    qualification: { type: String, default: '' },
    areas: { type: String, default: '' },
    image: ImageFieldSchema,
  },
  { _id: false }
);

const CoreFacultySchema = new Schema(
  {
    headingLight: { type: String, default: 'Meet Our' },
    headingBold: { type: String, default: 'Core Faculty' },
    members: [CoreFacultyMemberSchema],
  },
  { _id: false }
);

/* ─── International Faculty member schema ────────────────────── */

const InternationalFacultyMemberSchema = new Schema(
  {
    name: { type: String, default: '' },
    bio: { type: String, default: '' },
    image: ImageFieldSchema,
  },
  { _id: false }
);

const InternationalFacultySchema = new Schema(
  {
    headingLight: { type: String, default: 'Meet Our' },
    headingBold: { type: String, default: 'International Faculty' },
    introText: { type: String, default: '' },
    members: [InternationalFacultyMemberSchema],
  },
  { _id: false }
);

/* ─── Root schema ────────────────────────────────────────────── */

const FacultyPageSchema = new Schema(
  {
    _key: { type: String, default: 'faculty', index: true, unique: true },
    isPublished: { type: Boolean, default: false },
    banner: BannerSchema,
    coreFaculty: CoreFacultySchema,
    internationalFaculty: InternationalFacultySchema,
  },
  { timestamps: true }
);

export default models.FacultyPage ||
  mongoose.model('FacultyPage', FacultyPageSchema, 'facultypages');
