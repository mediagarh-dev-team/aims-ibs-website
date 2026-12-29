/**
 * Script to initialize Experiential Learning page with default data
 * Run: node scripts/init-experiential-learning.js
 */

const mongoose = require('mongoose');

// MongoDB connection string - update with your actual connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/aims-ibs';

const ExperientialLearningSchema = new mongoose.Schema(
  {
    _key: { type: String, default: 'experiential-learning', unique: true },
    isPublished: { type: Boolean, default: true },
    banner: {
      image: { url: String, publicId: String, alt: String },
      position: String,
      lineOne: String,
      description: String,
      primaryCtaLabel: String,
      primaryCtaHref: String,
      secondaryCtaLabel: String,
      secondaryCtaHref: String,
    },
    industrialVisits: {
      heading: String,
      description: String,
      tabs: [
        {
          id: String,
          label: String,
          images: [{ url: String, publicId: String, alt: String }],
        },
      ],
    },
    caseOMania: {
      heading: String,
      subheading: String,
      description: String,
      images: [{ url: String, publicId: String, alt: String, ratio: Number }],
    },
    livePresentations: {
      heading: String,
      description: String,
      rowOne: [{ url: String, publicId: String, alt: String }],
      rowTwo: [{ url: String, publicId: String, alt: String }],
    },
    adventureTrip: {
      heading: String,
      subheading: String,
      description: String,
      tabs: [
        {
          id: String,
          label: String,
          images: [{ url: String, publicId: String, alt: String }],
        },
      ],
    },
  },
  { timestamps: true }
);

const ExperientialLearningPage =
  mongoose.models.ExperientialLearningPage ||
  mongoose.model('ExperientialLearningPage', ExperientialLearningSchema, 'experientiallearningpages');

const defaultData = {
  _key: 'experiential-learning',
  isPublished: true,
  banner: {
    image: {
      url: '/images/about-us/clus-hero-banner.webp',
      publicId: '',
      alt: 'Experiential Learning',
    },
    position: 'left',
    lineOne: 'Experiential <b>Learning</b>',
    description:
      'Initiatives designed to bridge the gap between classroom concepts and real-world business practices for MBA students.',
    primaryCtaLabel: 'Join Today',
    primaryCtaHref: '/apply-now',
    secondaryCtaLabel: 'Download Handbook',
    secondaryCtaHref: '/handbook.pdf',
  },
  industrialVisits: {
    heading: 'Industrial <span class="font-semibold italic">Visits</span>',
    description:
      'Students visit the top companies, providing first-hand exposure to real-world business operations, industry practices, organisational structures and workplace environments.',
    tabs: [
      {
        id: 'sample-company',
        label: 'Sample Company',
        images: [],
      },
    ],
  },
  caseOMania: {
    heading: 'Case-o-<span class="font-semibold italic">Mania</span>',
    subheading: 'AIMS IBS Modern Turnaround to Case Studies',
    description:
      'An engaging case study competition that encourages students to think critically, analyse business situations and develop strategic solutions to real-world managerial challenges',
    images: [],
  },
  livePresentations: {
    heading: 'Live Project <span class="font-semibold italic">Presentations</span>',
    description:
      'Students explore actual business challenges, undertake research, analyze available information and develop <span class="font-medium text-white">actionable recommendations.</span>',
    rowOne: [],
    rowTwo: [],
  },
  adventureTrip: {
    heading: 'Adventure Learning <span class="font-semibold italic">Trip</span>',
    subheading: 'Adrenaline Shot for Career Growth',
    description:
      'The programme tests and develops essential qualities such as team building, endurance, consistency, hard work, smart work, adaptability and perseverance.',
    tabs: [
      {
        id: 'sample-group',
        label: 'Sample Group',
        images: [],
      },
    ],
  },
};

async function initializeExperientialLearning() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB successfully!');

    // Check if document already exists
    const existing = await ExperientialLearningPage.findOne({ _key: 'experiential-learning' });

    if (existing) {
      console.log('✅ Experiential Learning page already exists!');
      console.log('   isPublished:', existing.isPublished);
      console.log('   Created at:', existing.createdAt);
      
      // Update to published if not
      if (!existing.isPublished) {
        existing.isPublished = true;
        await existing.save();
        console.log('✅ Updated page to published status');
      }
    } else {
      console.log('Creating new Experiential Learning page...');
      const doc = await ExperientialLearningPage.create(defaultData);
      console.log('✅ Experiential Learning page created successfully!');
      console.log('   ID:', doc._id);
      console.log('   Published:', doc.isPublished);
    }

    console.log('\n✅ Initialization complete!');
    console.log('You can now:');
    console.log('1. Visit /admin/pages/experiential-learning to edit content');
    console.log('2. Visit /experiential-learning to see the page');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
}

initializeExperientialLearning();
