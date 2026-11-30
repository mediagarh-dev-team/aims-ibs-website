import CommonBanner from '../Common/CommonBanner';
import WelcomeFamily from './WelcomeFamily';
import Visionaries from './Visionaries';
import { connectDB } from '@/lib/mongodb';
import AimsIBSFamilyPage from '@/models/AimsIBSFamilyPage';

async function getFamilyPageData() {
  try {
    await connectDB();
    const doc = await AimsIBSFamilyPage.findOne({ _key: 'aims-ibs-family' }).lean();
    return doc || null;
  } catch {
    return null;
  }
}

export default async function MainAimsFamliy() {
  const pageData = await getFamilyPageData();

  const banner = pageData?.banner;
  const welcomeData = pageData?.welcomeFamily;
  const visionData = pageData?.visionaries;

  /* ── Banner props — fall back to hardcoded if not in DB yet ── */
  const bannerImage = banner?.image?.url
    ? banner.image.url.startsWith('http')
      ? banner.image.url
      : '/' + banner.image.url
    : '/images/about-us/aiims-family-bg-img.webp';

  return (
    <>
      <CommonBanner
        image={bannerImage}
        position={banner?.position || 'left'}
        lineOne={banner?.lineOne || 'Welcome to the'}
        lineTwo={banner?.lineTwo || '<b>AIMS IBS Family</b>'}
        description={banner?.description || 'Your goals have a home. And it starts right here.'}
        actions={[
          {
            label: banner?.primaryCtaLabel || 'Join Today',
            href: banner?.primaryCtaHref || '/apply-now',
            variant: 'primary',
            icon: 'arrow',
          },
          {
            label: banner?.secondaryCtaLabel || 'Download Handbook',
            href: banner?.secondaryCtaHref || '/handbook.pdf',
            variant: 'outline',
            icon: 'download',
            download: true,
          },
        ]}
      />
      <WelcomeFamily data={welcomeData} />
      <Visionaries data={visionData} />
    </>
  );
}
