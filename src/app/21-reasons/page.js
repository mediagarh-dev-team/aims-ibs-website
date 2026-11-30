import { getSeoData } from '@/lib/getSeoData';
import MainReasonsChooseAIMS from '@/components/21ReasonsChooseAIMS/MainReasonsChoose';

export async function generateMetadata() {
  return getSeoData('21-reasons');
}

export default function ReasonsToChooseAIMSPage() {
  return <MainReasonsChooseAIMS />;
}
