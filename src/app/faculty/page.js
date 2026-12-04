import { getSeoData } from '@/lib/getSeoData';
import MainFaculty from '@/components/Faculty/MainFaculty';
import { connectDB } from '@/lib/mongodb';
import mongoose from 'mongoose';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  return getSeoData('faculty');
}

async function getFacultyPageContent() {
  try {
    await connectDB();
    const doc = await mongoose.connection.db
      .collection('facultypages')
      .findOne({ _key: 'faculty' });
    if (!doc) return null;
    // Convert _id to string for safe serialization across server→client boundary
    return JSON.parse(JSON.stringify(doc));
  } catch {
    return null;
  }
}

export default async function FacultyPage() {
  const pageData = await getFacultyPageContent();
  return <MainFaculty data={pageData} />;
}
