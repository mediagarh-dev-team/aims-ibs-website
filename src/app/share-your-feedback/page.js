import { getSeoData } from '@/lib/getSeoData';
import MainStudentFeedback from '@/components/StudentFeedback/MainStudentFeedback';

export async function generateMetadata() {
  return getSeoData('share-your-feedback');
}

export default function ShareFeedbackPage() {
  return <MainStudentFeedback />;
}
