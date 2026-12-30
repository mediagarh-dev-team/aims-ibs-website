'use client';
import React from 'react';
import CommonBanner from '../Common/CommonBanner';
import KeyObjectives from './KeyObjectives';
import MentorPanel from './MentorPanel';
import MentoringSessions from './MentoringSessions';

export default function MainIndustryExperts({ data }) {
  if (!data) return null;

  const { banner, keyObjectives, mentorPanel, mentoringSessions } = data;

  return (
    <>
      {/* Banner — always shown */}
      <CommonBanner
        image={banner?.image?.url || '/images/about-us/clus-hero-banner.webp'}
        position={banner?.position || 'left'}
        lineOne={banner?.lineOne || 'Learn, Connect, and Grow'}
        lineTwo={banner?.lineTwo || 'with <b>Industry Experts</b>'}
        description={
          banner?.description ||
          'An initiative by AIMS IBS to connect MBA students directly with seasoned corporate leaders and domain practitioners.'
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

      {/* Key Objectives — only if items exist */}
      {keyObjectives?.items?.length > 0 && <KeyObjectives data={keyObjectives} />}

      {/* Mentor Panel — only if mentors exist */}
      {mentorPanel?.mentors?.length > 0 && <MentorPanel data={mentorPanel} />}

      {/* Mentoring Sessions — only if sessions exist */}
      {mentoringSessions?.sessions?.length > 0 && <MentoringSessions data={mentoringSessions} />}
    </>
  );
}
