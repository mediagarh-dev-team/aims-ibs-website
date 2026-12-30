import MainIndustryExperts from '@/components/IndustryExperts/MainIndustryExperts';
import { getSeoData } from '@/lib/getSeoData';
import { connectDB } from '@/lib/mongodb';
import IndustryExpertsPage from '@/models/IndustryExpertsPage';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  return getSeoData('industry-experts');
}

/* ── Default static content (shown before admin publishes anything) ── */
const STATIC_FALLBACK = {
  isPublished: true,
  banner: {
    image: { url: '', publicId: '', alt: '' },
    position: 'left',
    lineOne: 'Learn, Connect, and Grow',
    lineTwo: 'with <b>Industry Experts</b>',
    description:
      'An initiative by AIMS IBS to connect MBA students directly with seasoned corporate leaders and domain practitioners.',
    primaryCtaLabel: 'Join Today',
    primaryCtaHref: '/apply-now',
    secondaryCtaLabel: 'Download Handbook',
    secondaryCtaHref: '/handbook.pdf',
  },
  keyObjectives: {
    headingLight: 'Key Objectives &',
    headingBold: 'Student Takeaways',
    items: [
      {
        no: '01',
        title: 'Bridge Academia and Industry',
        desc: 'Translate theoretical frameworks into real-world business decisions.',
      },
      {
        no: '02',
        title: 'Specialization-Aligned Guidance',
        desc: 'Receive tailored mentorship mapped directly to your chosen MBA track.',
      },
      {
        no: '03',
        title: 'Career Readiness & Leadership',
        desc: 'Build professional competencies, interview confidence, and workplace clarity before graduation.',
      },
      {
        no: '04',
        title: 'Continuous Expert Interaction',
        desc: 'Engage in interactive sessions, live problem-solving, and open Q&A with active practitioners.',
      },
    ],
  },
  mentorPanel: {
    headingLight: 'Our Distinguished',
    headingBold: 'Industry Mentor Panel',
    mentors: [],
  },
  mentoringSessions: {
    headingLight: 'Industry Mentoring',
    headingBold: 'Sessions',
    sessionLabel: '',
    sessions: [],
  },
};

async function getIndustryExpertsData() {
  try {
    await connectDB();

    // In dev show unpublished too; in prod require isPublished
    const isDev = process.env.NODE_ENV === 'development';
    const query = isDev
      ? { _key: 'industry-experts' }
      : { _key: 'industry-experts', isPublished: true };

    const doc = await IndustryExpertsPage.findOne(query, { _key: 0, __v: 0 }).lean();
    return doc ? JSON.parse(JSON.stringify(doc)) : null;
  } catch {
    return null;
  }
}

export default async function MentoringByIndustryExpertsPage() {
  // Use DB data if available, otherwise fall back to static defaults so the
  // page is never a 404 before the admin has published anything.
  const data = (await getIndustryExpertsData()) ?? STATIC_FALLBACK;

  return <MainIndustryExperts data={data} />;
}
