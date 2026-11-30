import { getSeoData } from '@/lib/getSeoData';
import MainAimsFamliy from '@/components/AimsFamily/MainAimsFamliy';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  return getSeoData('aims-ibs-family');
}

async function getFamilyPageContent() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.startsWith('http')
      ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
      : 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/pages/aims-ibs-family`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data ?? null;
  } catch {
    return null;
  }
}

export default async function AimsIBSFamilyPage() {
  const pageData = await getFamilyPageContent();
  return <MainAimsFamliy data={pageData} />;
}
