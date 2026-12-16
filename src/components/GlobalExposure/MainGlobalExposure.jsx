'use client';
import React from 'react';
import CommonBanner from '../Common/CommonBanner';
import GlobalJourney from './GlobalJourney';
import GlobalExchange from './GlobalExchange';
import GlobalAssociations from './GlobalAssociations';
import GlobalCredentials from './GlobalCredentials';

/** Resolve any image URL: Cloudinary passes through, static paths get a leading slash */
function resolveUrl(url) {
  if (!url) return null;
  if (url.startsWith('http')) return url;
  return `/${url.replace(/^\//, '')}`;
}

export default function MainGlobalExposure({ data = null }) {
  const banner = data?.banner;

  const bannerImage = resolveUrl(banner?.image?.url); // null → banner renders without a background image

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
      <GlobalJourney data={data?.journey} />
      <GlobalExchange data={data?.exchange} />
      <GlobalAssociations data={data?.associations} />
      <GlobalCredentials data={data?.credentials} />
    </>
  );
}
