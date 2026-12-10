'use client';

/**
 * BlogEditorPage.jsx
 *
 * Wrapper that fetches the blog by id (for edit) or renders an empty editor (for new).
 */

import { useState, useEffect } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import { useAdminAuth } from '../AdminAuthProvider';
import BlogEditor from './BlogEditor';

export default function BlogEditorPage({ blogId }) {
  const { getToken } = useAdminAuth();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(!!blogId);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!blogId) return;

    setLoading(true);
    fetch(`/api/admin/blogs/${blogId}`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    })
      .then((r) => r.json())
      .then((json) => {
        if (json.success) {
          setData(json.data);
        } else {
          setError(json.message || 'Failed to load blog');
        }
      })
      .catch(() => setError('Network error'))
      .finally(() => setLoading(false));
  }, [blogId, getToken]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="size-8 animate-spin text-[#43358F]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-3 text-red-600">
        <AlertCircle className="size-8" />
        <p className="text-sm font-medium">{error}</p>
      </div>
    );
  }

  return <BlogEditor initialData={data} blogId={blogId || null} />;
}
