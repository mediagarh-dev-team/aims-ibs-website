import BlogEditorPage from '@/components/admin/blogs/BlogEditorPage';

export const metadata = { title: 'New Blog — Admin' };

export default function AdminNewBlogPage() {
  return <BlogEditorPage blogId={null} />;
}
