import { getSeoData } from '@/lib/getSeoData';
import MainIndustryKnowledge from '@/components/IndustryKnowledge/MainIndustryKnowledge';

export async function generateMetadata() {
  return getSeoData('industry-knowledge-partners');
}

export default function IndustryKnowledgePage() {
  return <MainIndustryKnowledge />;
}
