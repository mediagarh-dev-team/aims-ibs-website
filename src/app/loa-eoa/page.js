import { getSeoData } from '@/lib/getSeoData';
import MainLOAEOA from '@/components/LOAEOA/MainLOAEOA';

export async function generateMetadata() {
  return getSeoData('loa-eoa');
}

export default function LoaEoaPage() {
  return <MainLOAEOA />;
}
