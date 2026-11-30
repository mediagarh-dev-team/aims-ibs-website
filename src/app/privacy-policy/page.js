import { getSeoData } from '@/lib/getSeoData';
import PrivacyPolicy from '@/components/PrivacyPolicy/PrivacyPolicy';

export async function generateMetadata() {
  return getSeoData('privacy-policy');
}

export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}
