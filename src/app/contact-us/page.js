import MainContactUs from '@/components/ContactUs/MainContactUs';
import { getSeoData } from '@/lib/getSeoData';

export async function generateMetadata() {
  return getSeoData('contact-us');
}

export default function ContactUsPage() {
  return <MainContactUs />;
}
