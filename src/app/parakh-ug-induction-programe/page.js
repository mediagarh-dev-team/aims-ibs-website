import MainParakhUG from '@/components/ParakhUgInduction/MainParakhUG';
import { getSeoData } from '@/lib/getSeoData';

export async function generateMetadata() {
  return getSeoData('parakh-ug-induction-programe');
}

export default function ParakhUGInductionPage() {
  return (
    <MainParakhUG />
  );
}
