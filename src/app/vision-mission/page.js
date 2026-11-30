import { getSeoData } from '@/lib/getSeoData';
import MainVisionMission from '@/components/VisionMission/MainVisionMission';

export async function generateMetadata() {
  return getSeoData('vision-mission');
}

export default function VisionMissionPage() {
  return <MainVisionMission />;
}
