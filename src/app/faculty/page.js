import { getSeoData } from '@/lib/getSeoData';
import MainFaculty from '@/components/Faculty/MainFaculty';

export async function generateMetadata() {
  return getSeoData('faculty');
}

export default function FacultyPage() {
  return <MainFaculty />;
}
