import MainBlogDetail from '@/components/Blogs/BlogDetails/MainBlogDetail';
import { getSeoData } from '@/lib/getSeoData';

export async function generateMetadata() {
  return getSeoData('blog-detail');
}

export default function BlogDetailPage() {
  return <MainBlogDetail />;
}
