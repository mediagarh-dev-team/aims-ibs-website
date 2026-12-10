import { notFound } from 'next/navigation';
import MainBlogDetail from '@/components/Blogs/BlogDetails/MainBlogDetail';
import { generateSEO } from '@/_helper/seo';
import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';

export const dynamic = 'force-dynamic';

async function getBlog(slug) {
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
}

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
