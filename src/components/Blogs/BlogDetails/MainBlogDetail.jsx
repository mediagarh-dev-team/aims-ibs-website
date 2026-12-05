'use client';
import React from 'react';
import BlogHero from './BlogHero';
import BlogContent from './BlogContent';
import BlogFaqs from './BlogFaqs';
import RelatedBlogs from './RelatedBlogs';

export default function MainBlogDetail() {
  return (
    <>
      <BlogHero />
      <BlogContent />
      <BlogFaqs />
      <RelatedBlogs />
    </>
  );
}
