'use client';
import React from 'react';
import CommonBanner from '../Common/CommonBanner';
import IndustryLeaders from './IndustryLeaders';

export default function MainCorporateSeries() {
  return (
    <>
      <CommonBanner
        image="/images/industry-partner/corporate-hero-img.webp"
        position="left"
        lineOne="Corporate <b>Connect Series</b>"
        lineTwo=""
        description="The Corporate Connect Series at AIMS IBS brings industry into the classroom through regular, high-impact interactions with corporate leaders, entrepreneurs, and domain experts. These curated sessions offer real-world insights, foster industry awareness, and help students align their learning with the demands of the business world."
        actions={[
          { label: 'Join Today', href: '/apply-now', variant: 'primary', icon: 'arrow' },
          { label: 'Download Handbook', href: '/handbook.pdf', variant: 'outline', icon: 'download', download: true },
        ]}
      />
      <IndustryLeaders />
    </>
  );
}
