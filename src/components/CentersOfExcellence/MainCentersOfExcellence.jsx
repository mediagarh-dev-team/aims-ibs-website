"use client";

import React from "react";
import CommonBanner from "../Common/CommonBanner";
import CenterOfExcellence from "./CenterofExcellence";
import Gallery from "./Gallery";

export default function MainCentersOfExcellence() {
  return (
    <div>
      <CommonBanner
        image="/images/centres-of-excellence/Hero_Section.webp"
        position="left"
        lineOne="Centres of Excellence at"
        lineTwo="<b>AIMS IBS</b>"
        description="Nine specialized centres driving innovation, industry synergy, global exposure, and holistic student development at AIMS IBS."
        actions={[
          {
            label: "Join Today",
            href: "/apply-now",
            variant: "primary",
            icon: "arrow",
          },
          {
            label: "Download Handbook",
            href: "/handbook.pdf",
            variant: "outline",
            icon: "download",
            download: true,
          },
        ]}
      />
      <CenterOfExcellence />
      <Gallery />
    </div>
  );
}
