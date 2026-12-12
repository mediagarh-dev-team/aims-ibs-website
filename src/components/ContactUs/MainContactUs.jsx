'use client';
import React from 'react';
import CommonBanner from '../Common/CommonBanner';
import GetInTouch from './GetInTouch';

export default function MainContactUs() {
  return (
    <>
      <CommonBanner
        image="/images/about-us/contact-us-banner.webp"
        position="left"
        lineOne="Get In Touch"
        lineTwo="<b>Contact Us</b>"
        description="Your Journey to Management Excellence Starts Here"
        actions={[
          { label: 'Join Today', href: '/apply-now', variant: 'primary', icon: 'arrow' },
          { label: 'Download Handbook', href: '/handbook.pdf', variant: 'outline', icon: 'download', download: true },
        ]}
      />
      <GetInTouch />
    </>
  );
}
