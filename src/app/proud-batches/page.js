import { getSeoData } from '@/lib/getSeoData';
import MainBatch from '@/components/ProudBatches/MainBatch';

export async function generateMetadata() {
  return getSeoData('proud-batches');
}

export default function ProudBatchesPage() {
  return <MainBatch />;
}
