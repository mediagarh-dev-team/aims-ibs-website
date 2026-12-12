'use client';
import React from 'react';
import CommonBanner from '../Common/CommonBanner';
import ClubsCommittees from './ClubsCommittees';

export default function MainClubsAndCommittees() {
  return (
    <>
      <CommonBanner
        image="/images/about-us/clus-hero-banner.webp"
        position="left"
        lineOne="Clubs & Committees at"
        lineTwo="<b>AIMS IBS</b>"
        description="Everything you need to know about admissions, programs, placements, and more."
        actions={[
          { label: 'Join Today', href: '/apply-now', variant: 'primary', icon: 'arrow' },
          { label: 'Download Handbook', href: '/handbook.pdf', variant: 'outline', icon: 'download', download: true },
        ]}
      />
      <ClubsCommittees />
    </>
  );
}
