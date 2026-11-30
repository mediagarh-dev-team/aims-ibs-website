import { getSeoData } from '@/lib/getSeoData';
import MainAdmissionProcess from '@/components/AdmissionProcess/MainAdmissionProcess';

export async function generateMetadata() {
  return getSeoData('admission-process');
}

export default function AdmissionProcessPage() {
  return <MainAdmissionProcess />;
}
