import BlogEditorPage from '@/components/admin/blogs/BlogEditorPage';

export const metadata = { title: 'Edit Blog — Admin' };

export default async function AdminEditBlogPage({ params }) {
  const { id } = await params;
  return <BlogEditorPage blogId={id} />;
}
