'use client';
import CommonBanner from '@/components/Common/CommonBanner';
import React from 'react';
import RecentBlogs from './RecentBlogs';
import AllBlogs from './AllBlogs';

export default function MainBlogListing() {
  return (
    <>
      <CommonBanner
        image="/images/about-us/blog-listing-bg.webp"
        position="left"
        lineOne="AIMS IBS <b>Blogs</b>"
        lineTwo=""
        description="Stories, updates, and ideas from our campus and beyond."
        actions={[
          { label: 'Join Today', href: '/apply-now', variant: 'primary', icon: 'arrow' },
          { label: 'Download Handbook', href: '/handbook.pdf', variant: 'outline', icon: 'download', download: true },
        ]}
      />
      <RecentBlogs />
      <AllBlogs />
    </>
  );
}
