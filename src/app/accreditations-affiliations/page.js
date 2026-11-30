import { getSeoData } from '@/lib/getSeoData';
import MainAccreditation from '@/components/AccreditationAffilications/MainAccreditation';

export async function generateMetadata() {
  return getSeoData('accreditations-affiliations');
}

export default function AccreditationsPage() {
  return <MainAccreditation />;
}
