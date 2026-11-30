/**
 * AimsIBSFamilyPage.js — Mongoose model for the AIMS IBS Family page CMS content
 *
 * Singleton document (_key: "aims-ibs-family").
 * Sections: banner, welcomeFamily, visionaries
 */

import mongoose, { Schema, models } from 'mongoose';

/* ─── Shared sub-schemas ─────────────────────────────────────── */

const ImageFieldSchema = new Schema(
  {
    url:      { type: String, default: '' },
    publicId: { type: String, default: '' },
    alt:      { type: String, default: '' },
  },
  { _id: false }
);

/* ─── Banner section ─────────────────────────────────────────── */

const BannerSchema = new Schema(
  {
    image:       { type: ImageFieldSchema, default: () => ({}) },
    position:    { type: String, default: 'left' }, // left | center | right
    lineOne:     { type: String, default: 'Welcome to the' },
    lineTwo:     { type: String, default: '<b>AIMS IBS Family</b>' },
    description: { type: String, default: 'Your goals have a home. And it starts right here.' },
    primaryCtaLabel:    { type: String, default: 'Join Today' },
    primaryCtaHref:     { type: String, default: '/apply-now' },
    secondaryCtaLabel:  { type: String, default: 'Download Handbook' },
    secondaryCtaHref:   { type: String, default: '/handbook.pdf' },
  },
  { _id: false }
);

/* ─── Welcome Family section ─────────────────────────────────── */

const WelcomeFamilySchema = new Schema(
  {
    headingLight: { type: String, default: 'Welcome to the' },
    headingBold:  { type: String, default: 'AIMS IBS Family' },
    subtext:      { type: String, default: 'Your goals have a home. And it starts right here.' },
    bodyText:     { type: String, default: '' },
    image:        { type: ImageFieldSchema, default: () => ({}) },
  },
  { _id: false }
);

/* ─── Visionaries section ────────────────────────────────────── */

const VisionarySchema = new Schema(
  {
    name:  { type: String, default: '' },
    role:  { type: String, default: '' },
    image: { type: ImageFieldSchema, default: () => ({}) },
  },
  { _id: false }
);

const VisionariesSectionSchema = new Schema(
  {
    headingLight: { type: String, default: 'The Visionaries Behind' },
    headingBold:  { type: String, default: 'AIMS IBS' },
    items:        { type: [VisionarySchema], default: () => [] },
  },
  { _id: false }
);

/* ─── Root schema ────────────────────────────────────────────── */

const AimsIBSFamilyPageSchema = new Schema(
  {
    _key:        { type: String, default: 'aims-ibs-family', index: true, unique: true },
    isPublished: { type: Boolean, default: false },
    banner:          { type: BannerSchema,             default: () => ({}) },
    welcomeFamily:   { type: WelcomeFamilySchema,      default: () => ({}) },
    visionaries:     { type: VisionariesSectionSchema, default: () => ({}) },
  },
  { timestamps: true }
);

export default models.AimsIBSFamilyPage ||
  mongoose.model('AimsIBSFamilyPage', AimsIBSFamilyPageSchema, 'aimsfamilypages');
