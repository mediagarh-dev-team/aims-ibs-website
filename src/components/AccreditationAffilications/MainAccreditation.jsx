'use client';

import HeroAccreditation from './HeroAccreditation';
import AcademicExcellence from './AcademicExcellence';
import AccreditationCertificate from './AccreditationCertificate';
import HighlightAccreditation from './HighlightAccreditation';
import GlobalInternational from './GlobalInternational';
import QualityCredibility from './QualityCredibility';

export default function MainAccreditation() {
  return (
    <div>
      <HeroAccreditation />
      <AcademicExcellence />
      {/* <AccreditationCertificate /> */}
      <QualityCredibility />
      <HighlightAccreditation />
      <GlobalInternational />
    </div>
  );
}
