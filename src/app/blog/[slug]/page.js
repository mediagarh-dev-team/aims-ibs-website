import { notFound } from 'next/navigation';
import { cache } from 'react';
import MainBlogDetail from '@/components/Blogs/BlogDetails/MainBlogDetail';
import { generateSEO } from '@/_helper/seo';
import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';
import '@/models/BlogCategory'; // register schema so populate('categories') works

export const dynamic = 'force-dynamic';

/**
 * React cache() deduplicates calls with the same slug within one request.
 * generateMetadata and the page component both call getBlog(slug) — without
 * cache() they hit the DB twice on a cold start and the second call can get
 * null while the connection is still warming up.
 */
const getBlog = cache(async (slug) => {
  try {
    await connectDB();
    const blog = await Blog.findOne({ slug, isPublished: true })
      .populate('categories', 'name slug')
      .lean();
    if (!blog) return null;
    return JSON.parse(JSON.stringify(blog));
  } catch {
    return null;
  }
});

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) return { title: 'Blog | AIMS IBS' };
  return generateSEO({
    title: blog.seo?.metaTitle || blog.title,
    description: blog.seo?.metaDescription || blog.excerpt,
    keywords: blog.seo?.metaKeywords || '',
    image: blog.seo?.ogImage?.url || blog.coverImage?.url || '',
    path: `/blog/${slug}`,
  });
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) notFound();
  return <MainBlogDetail blog={blog} />;
}
