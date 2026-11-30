import { getSeoData } from '@/lib/getSeoData';
import MainRanking from '@/components/Ranking/MainRanking';

export async function generateMetadata() {
  return getSeoData('rankings-credentials-our-strenghts');
}

export default function RankingsPage() {
  return <MainRanking />;
}
