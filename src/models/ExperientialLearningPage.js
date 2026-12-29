/**
 * ExperientialLearningPage.js — Mongoose model for the Experiential Learning page CMS content
 *
 * Singleton doc (_key: "experiential-learning").
 * banner            — hero banner (image, heading lines, description, CTAs)
 * industrialVisits  — tabs with image galleries for different companies
 * caseOMania        — marquee photos with varied aspect ratios
 * livePresentations — two rows of marquee photos
 * adventureTrip     — tabs for different adventure groups with image galleries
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

const BannerSchema = new Schema(
  {
    image: ImageFieldSchema,
    position: { type: String, default: 'left' },
    lineOne: { type: String, default: 'Experiential <b>Learning</b>' },
    description: { type: String, default: 'Initiatives designed to bridge the gap between classroom concepts and real-world business practices for MBA students.' },
    primaryCtaLabel: { type: String, default: 'Join Today' },
    primaryCtaHref: { type: String, default: '/apply-now' },
    secondaryCtaLabel: { type: String, default: 'Download Handbook' },
    secondaryCtaHref: { type: String, default: '/handbook.pdf' },
  },
  { _id: false }
);

// Industrial Visits Section
const IndustrialVisitTabSchema = new Schema(
  {
    id: { type: String, required: true },
    label: { type: String, required: true },
    images: { type: [ImageFieldSchema], default: () => [] },
  },
  { _id: false }
);

const IndustrialVisitsSchema = new Schema(
  {
    heading: { type: String, default: 'Industrial <span class="font-light">Visits</span>' },
    description: { type: String, default: 'Students visit the top companies, providing first-hand exposure to real-world business operations, industry practices, organisational structures and workplace environments.' },
    tabs: { type: [IndustrialVisitTabSchema], default: () => [] },
  },
  { _id: false }
);

// Case-o-Mania Section
const CaseOManiaImageSchema = new Schema(
  {
    url: { type: String, default: '' },
    publicId: { type: String, default: '' },
    alt: { type: String, default: '' },
    ratio: { type: Number, default: 0.92 }, // width/height ratio for varied widths
  },
  { _id: false }
);

const CaseOManiaSchema = new Schema(
  {
    heading: { type: String, default: 'Case-o-<span class="font-semibold italic">Mania</span>' },
    subheading: { type: String, default: 'AIMS IBS Modern Turnaround to Case Studies' },
    description: { type: String, default: 'An engaging case study competition that encourages students to think critically, analyse business situations and develop strategic solutions to real-world managerial challenges' },
    images: { type: [CaseOManiaImageSchema], default: () => [] },
  },
  { _id: false }
);

// Live Presentations Section
const LivePresentationsSchema = new Schema(
  {
    heading: { type: String, default: 'Live Project <span class="font-semibold italic">Presentations</span>' },
    description: { type: String, default: 'Students explore actual business challenges, undertake research, analyze available information and develop <span class="font-medium text-white">actionable recommendations.</span>' },
    rowOne: { type: [ImageFieldSchema], default: () => [] },
    rowTwo: { type: [ImageFieldSchema], default: () => [] },
  },
  { _id: false }
);

// Adventure Trip Section
const AdventureTripTabSchema = new Schema(
  {
    id: { type: String, required: true },
    label: { type: String, required: true },
    images: { type: [ImageFieldSchema], default: () => [] },
  },
  { _id: false }
);

const AdventureTripSchema = new Schema(
  {
    heading: { type: String, default: 'Adventure Learning <span class="font-semibold italic">Trip</span>' },
    subheading: { type: String, default: 'Adrenaline Shot for Career Growth' },
    description: { type: String, default: 'The programme tests and develops essential qualities such as team building, endurance, consistency, hard work, smart work, adaptability and perseverance.' },
    tabs: { type: [AdventureTripTabSchema], default: () => [] },
  },
  { _id: false }
);

const ExperientialLearningPageSchema = new Schema(
  {
    _key: { type: String, default: 'experiential-learning', index: true, unique: true },
    isPublished: { type: Boolean, default: false },
    banner: { type: BannerSchema, default: () => ({}) },
    industrialVisits: { type: IndustrialVisitsSchema, default: () => ({}) },
    caseOMania: { type: CaseOManiaSchema, default: () => ({}) },
    livePresentations: { type: LivePresentationsSchema, default: () => ({}) },
    adventureTrip: { type: AdventureTripSchema, default: () => ({}) },
  },
  { timestamps: true }
);

export default models.ExperientialLearningPage ||
  mongoose.model('ExperientialLearningPage', ExperientialLearningPageSchema, 'experientiallearningpages');
