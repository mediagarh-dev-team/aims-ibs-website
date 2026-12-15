"use client";

import React from "react";
import CommonBanner from "../Common/CommonBanner";
import AdmissionSteps from "./AdmissionSteps";
import GeneralInstructions from "./GeneralInstructions";
import AdmissionForm from "./AdmissionForm";

export default function MainApplyOnline() {
    return (
        <div>
            <CommonBanner
                image="/images/pay-online/Hero_Container.webp"
                position="left"
                lineTwo="<b>Online Fee Payment</b>"
                description="Register to begin your online admission application. Create your account, fill in your details, upload your documents and submit your form in a few simple steps."
            />
            <AdmissionSteps />
            <GeneralInstructions />
            <AdmissionForm />
        </div>
    );
}
