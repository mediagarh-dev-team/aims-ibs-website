import { notFound } from 'next/navigation';
import MainGallery from '@/components/Gallery/MainGallery';
import { getSeoData } from '@/lib/getSeoData';
import { connectDB } from '@/lib/mongodb';
import GalleryPageModel from '@/models/GalleryPage';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  return getSeoData('gallery');
}

async function getGalleryData() {
  try {
    await connectDB();
    const doc = await GalleryPageModel.findOne({ _key: 'gallery' }, { _key: 0, __v: 0 }).lean();
    return doc ? JSON.parse(JSON.stringify(doc)) : null;
  } catch {
    return null;
  }
}

export default async function GalleryPage() {
  const data = await getGalleryData();

  // No DB document → page does not exist yet
  if (!data) notFound();

  return <MainGallery data={data} />;
}
