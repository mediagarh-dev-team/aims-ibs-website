'use client';
import React from 'react';
import CommonBanner from '../Common/CommonBanner';
import InductionProgram from './InductionProgram';
import ParakhSchedule from './ParakhSchedule';

export default function MainParakhUG() {
  return (
    <>
      <CommonBanner
        image="/images/programs/parakh-hero-img.webp"
        position="left"
        lineOne="3-Week Induction Program"
        lineTwo="<b>PARAKH</b>"
        description="Journey towards transformation"
        actions={[
          { label: 'Join Today', href: '/apply-now', variant: 'primary', icon: 'arrow' },
          { label: 'Download Handbook', href: '/handbook.pdf', variant: 'outline', icon: 'download', download: true },
        ]}
      />
      <InductionProgram />
      <ParakhSchedule />
    </>
  );
}
