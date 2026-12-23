"use client";

import React from "react";
import CommonBanner from "../Common/CommonBanner";
import SparkProgram from "./SparkProgram";
import SparkCta from "./SparkCta";

export default function MainSparkProgram() {
  return (
    <div>
      <CommonBanner
        image="/images/spark-program/Hero_Section.webp"
        position="left"
        lineOne="SPARK Program"
        lineTwo="<b> @ AIMS IBS </b>"
        description="The SPARK Program is our comprehensive personal and professional development journey designed to equip students with the skills, exposure, attitude, and knowledge they need to thrive, both in their careers and in life."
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
      <SparkProgram />
      <SparkCta />
    </div>
  );
}
