import { getSeoData } from '@/lib/getSeoData';
import MainInnovativePedagogy from '@/components/InnovativePedagogy/MainInnovativePedagogy';

export async function generateMetadata() {
  return getSeoData('value-added-programs-pedagogy');
}

export default function InnovativePedagogyPage() {
  return <MainInnovativePedagogy />;
}
