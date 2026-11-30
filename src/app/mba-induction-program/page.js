import { getSeoData } from '@/lib/getSeoData';
import MainMBAInductionProgram from '@/components/MBAInductionProgram/MainMBAInductionProgram';

export async function generateMetadata() {
  return getSeoData('mba-induction-program');
}

export default function MBAInductionPage() {
  return <MainMBAInductionProgram />;
}
