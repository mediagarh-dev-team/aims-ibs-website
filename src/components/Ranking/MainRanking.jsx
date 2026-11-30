'use client';
import React from 'react';
import RankingHero from './RankingHero';
import NationalRanking from './NationalRanking';
import ResearchRanking from './ResearchRanking';
import RankedResult from './RankedResult'
import IndustryRecognition from './IndustryRecognition';
export default function MainRanking() {
  return (
    <>
      <RankingHero />
      <NationalRanking />
      <ResearchRanking />
      <RankedResult />
      <IndustryRecognition />
    </>
  );
}
