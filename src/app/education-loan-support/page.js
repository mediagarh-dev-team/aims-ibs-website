import { getSeoData } from '@/lib/getSeoData';
import MainEducationLoan from '@/components/EducationLoan/MainEducationLoan';

export async function generateMetadata() {
  return getSeoData('education-loan-support');
}

export default function EducationLoanPage() {
  return <MainEducationLoan />;
}
