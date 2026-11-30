'use client';
import React from 'react';
import CommonBanner from '../Common/CommonBanner';
import Reasons from './Reasons';

export default function MainReasonsChooseAIMS() {
  return (
    <>
      <CommonBanner
        image="/images/why-aims-ibs/21-reaons-bg-image.webp"
        position="left"
        lineOne="21 Reasons That"
        lineTwo="Set You <b>Miles Ahead</b>"
        description="From Ivy League certifications and global exposure to industry-embedded learning and powerful mentorship, these 21 unmatched advantages make your experience more than just academic; they make it future-proof."
        actions={[
          { label: 'Join Today', href: '/apply-now', variant: 'primary', icon: 'arrow' },
          { label: 'Download Handbook', href: '/handbook.pdf', variant: 'outline', icon: 'download', download: true },
        ]}
      />
      <Reasons />
    </>
  );
}
