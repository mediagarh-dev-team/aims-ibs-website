'use client';

import CommonBanner from '../Common/CommonBanner';
import Faculties from './Faculties';

export default function MainFaculty({ data = null }) {
  const banner = data?.banner;
  const coreFaculty = data?.coreFaculty;
  const internationalFaculty = data?.internationalFaculty;

  /* ── Resolve any image URL from DB (relative or Cloudinary) ── */
  function resolveUrl(url, fallback) {
    if (!url) return fallback;
    if (url.startsWith('http')) return url; // Cloudinary
    return `/${url.replace(/^\//, '')}`; // local — ensure leading slash
  }

  const bannerImage = resolveUrl(banner?.image?.url, '/images/faculty/faculty-hero-bg-image.webp');

  return (
    <>
      <CommonBanner
        image={bannerImage}
        position={banner?.position || 'left'}
        lineOne={banner?.lineOne || 'Meet Our Esteemed'}
        lineTwo={banner?.lineTwo || '<b>Faculty</b>'}
        description={
          banner?.description ||
          'At AIMS IBS, our esteemed faculty members are the cornerstone of our academic excellence.'
        }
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
      <Faculties coreFaculty={coreFaculty} internationalFaculty={internationalFaculty} />
    </>
  );
}
