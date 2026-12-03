"use client";

import React from "react";
import CommonBanner from "../Common/CommonBanner";
import StudentGrievance from "./StudentGrievance";
import GrievanceTypesSection from "./GrievanceTypesSection";
import RaiseGrievanceSection from "./RaiseGrievanceSection";

export default function MainStudentGrievance() {

    return (
        <div>
            <CommonBanner image="/images/student-grievance/Hero_Container.webp"
                position="left"
                lineOne="<strong>Student Grievance</strong>"
                description="Ensuring fairness, transparency, and a safe environment for every student."
                actions={[
                    { label: 'Join Today', href: '/apply-now', variant: 'primary', icon: 'arrow' },
                    { label: 'Download Handbook', href: '/handbook.pdf', variant: 'outline', icon: 'download', download: true },
                ]}
            />
            <StudentGrievance />
            <GrievanceTypesSection />
            <RaiseGrievanceSection />
        </div>
    );
}