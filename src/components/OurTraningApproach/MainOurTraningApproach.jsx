'use client';
import React from 'react';
import CommonBanner from '../Common/CommonBanner';
import WhyIsTheUniqueApproach from './WhyIsTheUniqueApproach';
import TrainingApproach from './TrainingApproach';
import MakeItHappen from './MakeItHappen';
import ExpertMentorship from './ExpertMentorship';
import BeyondBSchools from './BeyondBSchools';

export default function MainOurTraningApproach() {
  return (
    <>
      <CommonBanner
        image="/images/industry-partner/Hero_Section.webp"
        position="left"
        lineOne="AIMS IBS Industry "
        lineTwo="<b>Integrated</b>"
        description="360 Degree Training Approach."
        actions={[
          { label: 'Join Today', href: '/apply-now', variant: 'primary', icon: 'arrow' },
          { label: 'Download Handbook', href: '/handbook.pdf', variant: 'outline', icon: 'download', download: true },
        ]}
      />
      <WhyIsTheUniqueApproach />
      <BeyondBSchools />
      <TrainingApproach />
      <MakeItHappen />
      <ExpertMentorship />
    </>
  );
}
