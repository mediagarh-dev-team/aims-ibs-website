import MainExperientialLearning from '@/components/ExperientialLearning/MainExperientialLearning';
import { getSeoData } from '@/lib/getSeoData';
import { connectDB } from '@/lib/mongodb';
import ExperientialLearningPageModel from '@/models/ExperientialLearningPage';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  return getSeoData('experiential-learning');
}

/* ── Default static content (shown before admin publishes anything) ── */
const STATIC_FALLBACK = {
  isPublished: true,
  banner: {
    image: { url: '', publicId: '', alt: '' },
    position: 'left',
    lineOne: 'Experiential <b>Learning</b>',
    description:
      'Initiatives designed to bridge the gap between classroom concepts and real-world business practices for MBA students.',
    primaryCtaLabel: 'Join Today',
    primaryCtaHref: '/apply-now',
    secondaryCtaLabel: 'Download Handbook',
    secondaryCtaHref: '/handbook.pdf',
  },
  industrialVisits: { heading: '', description: '', tabs: [] },
  caseOMania: { heading: '', subheading: '', description: '', images: [] },
  livePresentations: { heading: '', description: '', rowOne: [], rowTwo: [] },
  adventureTrip: { heading: '', subheading: '', description: '', tabs: [] },
};

async function getExperientialLearningData() {
  try {
    await connectDB();

    const isDev = process.env.NODE_ENV === 'development';
    const query = isDev
      ? { _key: 'experiential-learning' }
      : { _key: 'experiential-learning', isPublished: true };

    const doc = await ExperientialLearningPageModel.findOne(query, { _key: 0, __v: 0 }).lean();
    return doc ? JSON.parse(JSON.stringify(doc)) : null;
  } catch {
    return null;
  }
}

export default async function ExperientialLearningPage() {
  const data = (await getExperientialLearningData()) ?? STATIC_FALLBACK;

  return <MainExperientialLearning data={data} />;
}
