import { notFound } from 'next/navigation';
import MainGlobalExposure from '@/components/GlobalExposure/MainGlobalExposure';
import { getSeoData } from '@/lib/getSeoData';
import { connectDB } from '@/lib/mongodb';
import GlobalExposurePageModel from '@/models/GlobalExposurePage';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  return getSeoData('global-exposure');
}

async function getGlobalExposureData() {
  try {
    await connectDB();
    const doc = await GlobalExposurePageModel.findOne({ _key: 'global-exposure' }, { _key: 0, __v: 0 }).lean();
    return doc ? JSON.parse(JSON.stringify(doc)) : null;
  } catch {
    return null;
  }
}

export default async function GlobalExposurePage() {
  const data = await getGlobalExposureData();

  // No DB document → page does not exist yet
  if (!data) notFound();

  return <MainGlobalExposure data={data} />;
}
