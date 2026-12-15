"use client";

import React from "react";
import CommonBanner from "../Common/CommonBanner";
import PayOnline from "./PayOnline";

export default function MainPayOnline() {
    return (
        <div>
            <CommonBanner
                image="/images/pay-online/payHeroSection.webp"
                position="left"
                lineTwo="<b>Pay Online</b>"
                description="Select your payment option below and complete your online admission fee payment in just a few clicks. Streamline your payment experience by choosing the applicable fee type, reviewing the details, and securely processing your payment through our online portal."
            />
            <PayOnline />
        </div>
    );
}
