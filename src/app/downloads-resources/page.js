import { getSeoData } from '@/lib/getSeoData';
import MainDownloadResources from '@/components/DownloadResources/MainDownloadResources';

export async function generateMetadata() {
  return getSeoData('downloads-resources');
}

export default function DownloadResourcesPage() {
  return <MainDownloadResources />;
}
