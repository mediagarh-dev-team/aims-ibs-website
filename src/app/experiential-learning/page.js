import { notFound } from 'next/navigation';
import MainExperientialLearning from '@/components/ExperientialLearning/MainExperientialLearning';
import { getSeoData } from '@/lib/getSeoData';
import { connectDB } from '@/lib/mongodb';
import ExperientialLearningPageModel from '@/models/ExperientialLearningPage';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  return getSeoData('experiential-learning');
}

async function getExperientialLearningData() {
  try {
    await connectDB();
    const doc = await ExperientialLearningPageModel.findOne(
      { _key: 'experiential-learning', isPublished: true },
      { _key: 0, __v: 0 },
    ).lean();
    return doc ? JSON.parse(JSON.stringify(doc)) : null;
  } catch {
    return null;
  }
}

export default async function ExperientialLearningPage() {
  const data = await getExperientialLearningData();

  if (!data) notFound();

  return <MainExperientialLearning data={data} />;
}
