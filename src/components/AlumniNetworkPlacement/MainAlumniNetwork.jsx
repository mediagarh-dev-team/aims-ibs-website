'use client';

import CommonBanner from "../Common/CommonBanner";
import AlumniNetwork from "./AlumniNetwork";
import BeyoundCampus from "./BeyoundCampus";
import InternationalPresence from "./InternationalPresence";
import Pivotal from "./pivotal";

export default function MainAlumniNetwork() {
    return (
        <div>
            <CommonBanner image="/images/alumni-network-placement/Hero_Container.webp"
                position="left"
                lineOne="Global Alumni Network <strong>& Placement</strong>"
                description="At AIMS IBS, placements go beyond job offers. Our robust placement training, industry mentoring, and company-specific prep ensure you don’t just find a job, you launch a career."
                actions={[
                    { label: 'Join Today', href: '/apply-now', variant: 'primary', icon: 'arrow' },
                    { label: 'Download Handbook', href: '/handbook.pdf', variant: 'outline', icon: 'download', download: true },
                ]}
            />
            <BeyoundCampus />
            <AlumniNetwork />
            <InternationalPresence />
            <Pivotal />
        </div>
    );
}
