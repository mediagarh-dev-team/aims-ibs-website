'use client';

import CommonBanner from '../Common/CommonBanner';
import WelcomeFamily from './WelcomeFamily';
import Visionaries from './Visionaries';

export default function MainAimsFamliy({ data = null }) {
  const banner = data?.banner;
  const welcomeData = data?.welcomeFamily;
  const visionData = data?.visionaries;

  /* ── Resolve any image URL from DB (relative or Cloudinary) ── */
  function resolveUrl(url, fallback) {
    if (!url) return fallback;
    if (url.startsWith('http')) return url; // Cloudinary
    return `/${url.replace(/^\//, '')}`; // local — ensure leading slash
  }

  const bannerImage = resolveUrl(banner?.image?.url, null);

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
