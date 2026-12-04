'use client';
import React from 'react';
import CommonBanner from '../Common/CommonBanner';
import Faculties from './Faculties';

export default function MainFaculty() {
  return (
    <>
      <CommonBanner
        image="/images/faculty/faculty-hero-bg-image.webp"
        position="left"
        lineOne="Meet Our Esteemed"
        lineTwo="<b>Faculty</b>"
        description="At AIMS IBS, our esteemed faculty members are the cornerstone of our academic excellence. With a blend of rich academic backgrounds and extensive industry experience, they are dedicated to nurturing the next generation of business leaders. "
        actions={[
          { label: 'Join Today', href: '/apply-now', variant: 'primary', icon: 'arrow' },
          { label: 'Download Handbook', href: '/handbook.pdf', variant: 'outline', icon: 'download', download: true },
        ]}
      />
      <Faculties />
    </>
  );
}
