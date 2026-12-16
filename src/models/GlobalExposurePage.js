/**
 * GlobalExposurePage.js — CMS model for the Global Exposure page
 *
 * Singleton doc (_key: "global-exposure").
 * journey       — intro section (heading, text, photo)
 * exchange       — two gallery groups (Global Exposure Trip / International
 *                  Industry Visits), each with year tabs and image lists
 * credentials    — year tabs with image lists + section heading/subtext
 * associations   — swiper cards (country, name, desc, href, image)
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
    image:              ImageFieldSchema,
    position:           { type: String, default: 'left' },
    lineOne:            { type: String, default: 'Global Exposure Trips at' },
    lineTwo:            { type: String, default: '<b>AIMS IBS</b>' },
    description:        { type: String, default: 'Experience learning beyond borders and gain a truly international perspective.' },
    primaryCtaLabel:    { type: String, default: 'Join Today' },
    primaryCtaHref:     { type: String, default: '/apply-now' },
    secondaryCtaLabel:  { type: String, default: 'Download Handbook' },
    secondaryCtaHref:   { type: String, default: '/handbook.pdf' },
  },
  { _id: false }
);

const JourneySchema = new Schema(
  {
    heading: { type: String, default: 'A Journey into Global Business' },
    bodyText: { type: String, default: '' },
    image:    ImageFieldSchema,
  },
  { _id: false }
);

const YearTabSchema = new Schema(
  {
    id:     { type: String, default: '' },   // e.g. '2022-2024'
    label:  { type: String, default: '' },   // e.g. '2022 - 2024'
    images: { type: [ImageFieldSchema], default: () => [] },
  },
  { _id: false }
);

const ExchangeGroupSchema = new Schema(
  {
    id:          { type: String, default: '' },   // 'exposure' | 'visits'
    lead:        { type: String, default: '' },
    bold:        { type: String, default: '' },
    defaultYear: { type: String, default: '' },
    years:       { type: [YearTabSchema], default: () => [] },
  },
  { _id: false }
);

const ExchangeSchema = new Schema(
  {
    headingLight: { type: String, default: 'Global Exposure &' },
    headingBold:  { type: String, default: 'International Exchange' },
    subtext:      { type: String, default: '' },
    groups:       { type: [ExchangeGroupSchema], default: () => [] },
  },
  { _id: false }
);

const CredentialsSchema = new Schema(
  {
    headingLight: { type: String, default: 'Stay Ahead with' },
    headingBold:  { type: String, default: 'Global Credentials' },
    subtext:      { type: String, default: '' },
    defaultYear:  { type: String, default: '' },
    years:         { type: [YearTabSchema], default: () => [] },
  },
  { _id: false }
);

const AssociationItemSchema = new Schema(
  {
    country: { type: String, default: '' },
    name:    { type: String, default: '' },
    desc:    { type: String, default: '' },
    href:    { type: String, default: '/international-associations' },
    image:   ImageFieldSchema,
  },
  { _id: false }
);

const AssociationsSchema = new Schema(
  {
    headingLight: { type: String, default: 'Global Collaborations &' },
    headingBold:  { type: String, default: 'International Associations' },
    items:        { type: [AssociationItemSchema], default: () => [] },
  },
  { _id: false }
);

const GlobalExposurePageSchema = new Schema(
  {
    _key:         { type: String, default: 'global-exposure', index: true, unique: true },
    isPublished:  { type: Boolean, default: false },
    banner:       { type: BannerSchema,      default: () => ({}) },
    journey:      { type: JourneySchema,     default: () => ({}) },
    exchange:     { type: ExchangeSchema,    default: () => ({}) },
    credentials:  { type: CredentialsSchema, default: () => ({}) },
    associations: { type: AssociationsSchema, default: () => ({}) },
  },
  { timestamps: true }
);

export default models.GlobalExposurePage ||
  mongoose.model('GlobalExposurePage', GlobalExposurePageSchema, 'globalexposurepages');
