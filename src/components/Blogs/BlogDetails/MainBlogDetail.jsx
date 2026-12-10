'use client';
import React from 'react';
import BlogHero from './BlogHero';
import BlogContent from './BlogContent';
import BlogFaqs from './BlogFaqs';
import RelatedBlogs from './RelatedBlogs';

export default function MainBlogDetail({ blog }) {
  return (
    <>
      <BlogHero post={blog} />
      <BlogContent post={blog} />
      {blog?.faqs?.length > 0 && <BlogFaqs faqs={blog.faqs} />}
      <RelatedBlogs currentSlug={blog?.slug} />
    </>
  );
}
