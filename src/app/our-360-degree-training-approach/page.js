import { getSeoData } from '@/lib/getSeoData';
import MainOurTraningApproach from '@/components/OurTraningApproach/MainOurTraningApproach';

export async function generateMetadata() {
  return getSeoData('our-360-degree-training-approach');
}

export default function TrainingApproachPage() {
  return <MainOurTraningApproach />;
}
