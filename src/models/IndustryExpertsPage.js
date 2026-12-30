/**
 * IndustryExpertsPage.js — Mongoose model for the Mentoring by Industry Experts page
 *
 * Singleton doc (_key: "industry-experts").
 * Sections:
 *   banner            — hero banner
 *   keyObjectives     — 4 objective cards with number, title, description
 *   mentorPanel       — heading + list of mentor cards
 *   mentoringSessions — session label + list of session cards
 */

import mongoose, { Schema, models } from 'mongoose';

/* ─── Shared ───────────────────────────────────────────────────── */
const ImageFieldSchema = new Schema(
  {
    url:      { type: String, default: '' },
    publicId: { type: String, default: '' },
    alt:      { type: String, default: '' },
  },
  { _id: false }
);

/* ─── Banner ───────────────────────────────────────────────────── */
const BannerSchema = new Schema(
  {
    image:              { type: ImageFieldSchema, default: () => ({}) },
    position:           { type: String, default: 'left' },
    lineOne:            { type: String, default: 'Learn, Connect, and Grow' },
    lineTwo:            { type: String, default: 'with <b>Industry Experts</b>' },
    description:        { type: String, default: 'An initiative by AIMS IBS to connect MBA students directly with seasoned corporate leaders and domain practitioners.' },
    primaryCtaLabel:    { type: String, default: 'Join Today' },
    primaryCtaHref:     { type: String, default: '/apply-now' },
    secondaryCtaLabel:  { type: String, default: 'Download Handbook' },
    secondaryCtaHref:   { type: String, default: '/handbook.pdf' },
  },
  { _id: false }
);

/* ─── Key Objectives ───────────────────────────────────────────── */
const ObjectiveSchema = new Schema(
  {
    no:    { type: String, default: '01' },
    title: { type: String, default: '' },
    desc:  { type: String, default: '' },
  },
  { _id: false }
);

const KeyObjectivesSchema = new Schema(
  {
    headingLight: { type: String, default: 'Key Objectives &' },
    headingBold:  { type: String, default: 'Student Takeaways' },
    items:        { type: [ObjectiveSchema], default: () => [] },
  },
  { _id: false }
);

/* ─── Mentor Panel ─────────────────────────────────────────────── */
const MentorSchema = new Schema(
  {
    name:     { type: String, default: '' },
    role:     { type: String, default: '' },
    area:     { type: String, default: '' },
    linkedin: { type: String, default: '#' },
    image:    { type: ImageFieldSchema, default: () => ({}) },
  },
  { _id: false }
);

const MentorPanelSchema = new Schema(
  {
    headingLight: { type: String, default: 'Our Distinguished' },
    headingBold:  { type: String, default: 'Industry Mentor Panel' },
    mentors:      { type: [MentorSchema], default: () => [] },
  },
  { _id: false }
);

/* ─── Mentoring Sessions ───────────────────────────────────────── */
const SessionSchema = new Schema(
  {
    title:  { type: String, default: '' },
    tag:    { type: String, default: '' },
    report: { type: String, default: '' }, // empty string = no download
    image:  { type: ImageFieldSchema, default: () => ({}) },
  },
  { _id: false }
);

const MentoringSessionsSchema = new Schema(
  {
    headingLight:  { type: String, default: 'Industry Mentoring' },
    headingBold:   { type: String, default: 'Sessions' },
    sessionLabel:  { type: String, default: 'Session 1 | 8th August, 2026' },
    sessions:      { type: [SessionSchema], default: () => [] },
  },
  { _id: false }
);

/* ─── Root ──────────────────────────────────────────────────────── */
const IndustryExpertsPageSchema = new Schema(
  {
    _key:              { type: String, default: 'industry-experts', index: true, unique: true },
    isPublished:       { type: Boolean, default: false },
    banner:            { type: BannerSchema,            default: () => ({}) },
    keyObjectives:     { type: KeyObjectivesSchema,     default: () => ({}) },
    mentorPanel:       { type: MentorPanelSchema,       default: () => ({}) },
    mentoringSessions: { type: MentoringSessionsSchema, default: () => ({}) },
  },
  { timestamps: true }
);

export default models.IndustryExpertsPage ||
  mongoose.model('IndustryExpertsPage', IndustryExpertsPageSchema, 'industryexpertspages');
