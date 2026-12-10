import MainBlogListing from '@/components/Blogs/BlogListing/MainBlogListing';
import { getSeoData } from '@/lib/getSeoData';
import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';
import BlogCategory from '@/models/BlogCategory';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  return getSeoData('blog');
}

async function getRecentBlogs() {
  try {
    await connectDB();
    const blogs = await Blog.find({ isPublished: true })
      .populate('categories', 'name slug')
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(3)
      .select('-content')
      .lean();
    return JSON.parse(JSON.stringify(blogs)); // strip non-serialisable ObjectIds
  } catch {
    return [];
  }
}

async function getAllBlogsData() {
  try {
    await connectDB();
    const filter = { isPublished: true };
    const [blogs, total, categories] = await Promise.all([
      Blog.find(filter)
        .populate('categories', 'name slug')
        .sort({ publishedAt: -1, createdAt: -1 })
        .limit(12)
        .select('-content')
        .lean(),
      Blog.countDocuments(filter),
      BlogCategory.find({ isActive: true }).sort({ name: 1 }).lean(),
    ]);
    return JSON.parse(JSON.stringify({ blogs, total, categories }));
  } catch {
    return { blogs: [], total: 0, categories: [] };
  }
}

export default async function BlogPage() {
  const [recentData, allData] = await Promise.all([getRecentBlogs(), getAllBlogsData()]);

  return (
    <MainBlogListing
      recentBlogs={recentData}
      initialBlogs={allData.blogs}
      initialCategories={allData.categories}
      initialTotal={allData.total}
    />
  );
}
