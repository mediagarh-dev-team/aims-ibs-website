import MainBlogListing from '@/components/Blogs/BlogListing/MainBlogListing';
import { getSeoData } from '@/lib/getSeoData';

export async function generateMetadata() {
  return getSeoData('blog');
}

export default function BlogPage() {
  return <MainBlogListing />;
}
