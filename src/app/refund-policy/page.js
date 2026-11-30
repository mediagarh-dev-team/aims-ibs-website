import { getSeoData } from '@/lib/getSeoData';
import RefundPolicy from '@/components/RefundPolicy/RefundPolicy';

export async function generateMetadata() {
  return getSeoData('refund-policy');
}

export default function RefundPolicyPage() {
  return <RefundPolicy />;
}
