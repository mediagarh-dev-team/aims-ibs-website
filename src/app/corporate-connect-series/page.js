import { getSeoData } from '@/lib/getSeoData';
import MainCorporateSeries from '@/components/CorporateSeries/MainCorporateSeries';

export async function generateMetadata() {
  return getSeoData('corporate-connect-series');
}

export default function corporateConnectSeriesPage() {
  return <MainCorporateSeries />;
}
