'use client';
import React from 'react';
import CommonBanner from '../Common/CommonBanner';
import IndustrialVisits from './IndustrialVisits';
import CaseOMania from './CaseOMania';
import LivePresentations from './LivePresentations';
import AdventureTrip from './AdventureTrip';

export default function MainExperientialLearning({ data }) {
  if (!data) return null;

  const { banner, industrialVisits, caseOMania, livePresentations, adventureTrip } = data;

  // Check if sections have data
  const hasIndustrialVisits =
    industrialVisits?.tabs?.length > 0 && industrialVisits.tabs.some((tab) => tab.images?.length > 0);

  const hasCaseOMania = caseOMania?.images?.length > 0;

  const hasLivePresentations = livePresentations?.rowOne?.length > 0 || livePresentations?.rowTwo?.length > 0;

  const hasAdventureTrip = adventureTrip?.tabs?.length > 0 && adventureTrip.tabs.some((tab) => tab.images?.length > 0);

  return (
    <>
      {/* Banner Section - Always show */}
      <CommonBanner
        image={banner?.image?.url || '/images/about-us/clus-hero-banner.webp'}
        position={banner?.position || 'left'}
        lineOne={banner?.lineOne || 'Experiential <b>Learning</b>'}
        description={
          banner?.description ||
          'Initiatives designed to bridge the gap between classroom concepts and real-world business practices for MBA students.'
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

      {/* Industrial Visits - Only show if has data */}
      {hasIndustrialVisits && <IndustrialVisits data={industrialVisits} />}

      {/* Case-o-Mania - Only show if has data */}
      {hasCaseOMania && <CaseOMania data={caseOMania} />}

      {/* Live Presentations - Only show if has data */}
      {hasLivePresentations && <LivePresentations data={livePresentations} />}

      {/* Adventure Trip - Only show if has data */}
      {hasAdventureTrip && <AdventureTrip data={adventureTrip} />}
    </>
  );
}
