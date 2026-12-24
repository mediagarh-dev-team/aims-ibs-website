"use client";

import React from "react";
import AimsExperience from "./AimsExperience";
import StudentBenefits from "./StudentBenefits";
import SpecialEvents from "./SpecialEvents";
import ClubsCommittees from "./ClubsCommittees";
import StudentLife from "./StudentLife";
import ExperienceCta from "./ExperienceCta";
import GlobalExposure from "./GlobalExposure";
const BANNER_DESKTOP = `${process.env.IMG_PATH}images/aims-experience/` + "Container-3.webp";
const BANNER_MOBILE = `${process.env.IMG_PATH}images/aims-experience/` + "Marqueeband-mobile.webp";

export default function MainAIMSExperience() {
    return (
        <div>
            <AimsExperience />
            <GlobalExposure />
            <StudentBenefits />
            <picture className="block w-full h-full">
                <source media="(min-width: 768px)" srcSet={BANNER_DESKTOP} />
                <img
                    src={BANNER_MOBILE}
                    alt="AIMS IBS campus life"
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                />
            </picture>
            <SpecialEvents />
            <ClubsCommittees />
            <StudentLife />
            <ExperienceCta />
        </div>
    );
}
