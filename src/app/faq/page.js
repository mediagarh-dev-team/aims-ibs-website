import { getSeoData } from '@/lib/getSeoData';
import MainFaq from '@/components/Faq/MainFaq';

export async function generateMetadata() {
  return getSeoData('faq');
}

export default function FaqPage() {
  return <MainFaq />;
}
