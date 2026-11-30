import { getSeoData } from '@/lib/getSeoData';
import MainPlacementStatistics from '@/components/PlacementStatistics/MainPlacementStatistics';

export async function generateMetadata() {
  return getSeoData('placement-statistics');
}

export default function PlacementStatisticsPage() {
  return <MainPlacementStatistics />;
}
