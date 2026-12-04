import MainMediaCoverage from '@/components/MediaCoverage/MainMediaCoverage';
import { getSeoData } from '@/lib/getSeoData';

export async function generateMetadata() {
  return getSeoData('media-coverage');
}

export default function MediaCoveragePage() {
  return <MainMediaCoverage />;
}
