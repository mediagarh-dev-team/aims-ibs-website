import { getSeoData } from '@/lib/getSeoData';
import MainIndustryRelavantCertificate from '@/components/IndustryRelevantCertifications/MainIndustryRelavantCertificate';

export async function generateMetadata() {
  return getSeoData('industry-relevant-certifications');
}

export default function IndustryCertificationsPage() {
  return <MainIndustryRelavantCertificate />;
}
