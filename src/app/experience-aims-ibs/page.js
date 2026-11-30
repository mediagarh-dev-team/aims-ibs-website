import { getSeoData } from '@/lib/getSeoData';
import MainExperienceAIMSIBS from '@/components/ExperienceAIMSIBS/MainExperienceAIMSIBS';

export async function generateMetadata() {
  return getSeoData('experience-aims-ibs');
}

export default function ExperienceAIMSIBSPage() {
  return <MainExperienceAIMSIBS />;
}
