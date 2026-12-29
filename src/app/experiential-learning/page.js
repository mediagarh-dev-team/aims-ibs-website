import { notFound } from 'next/navigation';
import MainExperientialLearning from '@/components/ExperientialLearning/MainExperientialLearning';
import { getSeoData } from '@/lib/getSeoData';

export async function generateMetadata() {
  return getSeoData('experiential-learning');
}

async function getExperientialLearningData() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/pages/experiential-learning`, {
      next: { revalidate: 10 }, // Revalidate every 10 seconds
    });

    if (!res.ok) {
      if (res.status === 404) {
        return null;
      }
      throw new Error('Failed to fetch experiential learning data');
    }

    const result = await res.json();
    return result.data;
  } catch (error) {
    console.error('Error fetching experiential learning data:', error);
    return null;
  }
}

export default async function ExperientialLearningPage() {
  const data = await getExperientialLearningData();

  // If no data or not published, show 404
  if (!data) {
    notFound();
  }

  return <MainExperientialLearning data={data} />;
}
