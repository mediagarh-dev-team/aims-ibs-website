'use client';
import React from 'react';
import CommonBanner from '../Common/CommonBanner';
import MediaCoverage from './MediaCoverage';

export default function MainMediaCoverage() {
  return (
    <>
      <CommonBanner
        image="/images/about-us/media-covrage-hero-bg.webp"
        position="left"
        lineOne="AIMS IBS In the"
        lineTwo="<b>Spotlight</b>"
        description="We're making headlines through innovation, global learning, and forward-thinking curriculum."
        actions={[
          { label: 'Join Today', href: '/apply-now', variant: 'primary', icon: 'arrow' },
          { label: 'Download Handbook', href: '/handbook.pdf', variant: 'outline', icon: 'download', download: true },
        ]}
      />
      <MediaCoverage />
    </>
  );
}
