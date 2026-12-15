'use client';
import React from 'react';
import CommonBanner from '../Common/CommonBanner';
import GallerySection from './GallerySection';

export default function MainGallery({ data = null }) {
  const banner = data?.banner;

  const bannerImage = banner?.image?.url
    ? banner.image.url.startsWith('http')
      ? banner.image.url
      : `/${banner.image.url.replace(/^\//, '')}`
    : null; // no static fallback — renders without a background image

  return (
    <>
      <CommonBanner
        image={bannerImage}
        position={banner?.position || 'left'}
        lineOne={banner?.lineOne || ''}
        lineTwo={banner?.lineTwo || ''}
        description={banner?.description || ''}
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
      <GallerySection data={data} />
    </>
  );
}
