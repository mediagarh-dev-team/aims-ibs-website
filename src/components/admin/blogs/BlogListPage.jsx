'use client';

/**
 * BlogListPage.jsx
 *
 * Table of all blog posts with search, pagination and actions.
 */

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Loader2,
  Star,
  ChevronLeft,
  ChevronRight,
  FileText,
} from 'lucide-react';
import { useAdminAuth } from '../AdminAuthProvider';

function StatusBadge({ published }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
        published ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
      }`}
    >
      {published ? 'Published' : 'Draft'}
    </span>
  );
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function BlogListPage() {
  const router = useRouter();
  const { getToken } = useAdminAuth();

  const [blogs, setBlogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const limit = 20;

  const [confirmDelete, setConfirmDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);

  function showToast(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  /* ── debounce search ── */
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 350);
    return () => clearTimeout(t);
  }, [search]);

  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit });
      if (debouncedSearch) params.set('search', debouncedSearch);

      const res = await fetch(`/api/admin/blogs?${params}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const json = await res.json();
      if (json.success) {
        setBlogs(json.data.blogs);
        setTotal(json.data.total);
      }
    } catch {
      /* noop */
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, getToken]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  async function handleDelete(id) {
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/blogs/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const json = await res.json();
      if (json.success) {
        setBlogs((prev) => prev.filter((b) => b._id !== id));
        setTotal((p) => p - 1);
        showToast('Blog deleted');
      } else {
        showToast(json.message || 'Failed to delete', 'error');
      }
    } catch {
      showToast('Network error', 'error');
    } finally {
      setDeleting(false);
      setConfirmDelete(null);
    }
  }

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#090909]">All Blogs</h1>
          <p className="mt-0.5 text-sm text-[#888]">{total} post{total !== 1 ? 's' : ''} total</p>
        </div>
        <button
          type="button"
          onClick={() => router.push('/admin/blogs/new')}
          className="inline-flex items-center gap-2 rounded-xl bg-[#43358F] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#392b77]"
        >
          <Plus className="size-4" />
          New Blog
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#BBBBBB]" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search blogs by title, author…"
          className="w-full rounded-xl border border-[#E0E0E0] bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#43358F] focus:ring-2 focus:ring-[#43358F]/15"
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#EBEBEB] bg-white shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="size-6 animate-spin text-[#43358F]" />
          </div>
        ) : blogs.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-[#999]">
            <FileText className="size-10 text-[#DDD]" />
            <p className="text-sm">{debouncedSearch ? 'No blogs match your search' : 'No blogs yet'}</p>
            {!debouncedSearch && (
              <button
                type="button"
                onClick={() => router.push('/admin/blogs/new')}
                className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-[#43358F] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#392b77]"
              >
                <Plus className="size-3.5" /> Create your first blog
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#F5F5F5] bg-[#FAFAFC]">
                  <th className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-[#999]">
                    Title
                  </th>
                  <th className="hidden px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-[#999] md:table-cell">
                    Categories
                  </th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-[#999]">
                    Status
                  </th>
                  <th className="hidden px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-[#999] lg:table-cell">
                    Date
                  </th>
                  <th className="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-wide text-[#999]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5F5F5]">
                {blogs.map((blog) => (
                  <tr key={blog._id} className="group transition hover:bg-[#FAFAFC]">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        {blog.isFeatured && (
                          <Star className="size-3.5 shrink-0 fill-amber-400 text-amber-400" />
                        )}
                        <div>
                          <p className="font-medium text-[#090909] leading-snug line-clamp-1">{blog.title}</p>
                          <p className="mt-0.5 text-[11px] text-[#999]">{blog.author}</p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3.5 md:table-cell">
                      <span className="text-xs text-[#666]">
                        {blog.categories?.length
                          ? blog.categories.map((c) => c.name).join(', ')
                          : '—'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge published={blog.isPublished} />
                    </td>
                    <td className="hidden px-4 py-3.5 lg:table-cell">
                      <span className="text-xs text-[#999]">
                        {formatDate(blog.publishedAt || blog.createdAt)}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => router.push(`/admin/blogs/${blog._id}/edit`)}
                          className="grid size-8 place-items-center rounded-lg text-[#BBBBBB] transition hover:bg-[#F5F5FA] hover:text-[#43358F]"
                          title="Edit"
                        >
                          <Pencil className="size-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(blog)}
                          className="grid size-8 place-items-center rounded-lg text-[#BBBBBB] transition hover:bg-red-50 hover:text-red-500"
                          title="Delete"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#888]">
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E0E0E0] px-3 py-1.5 text-sm font-medium text-[#666] transition hover:border-[#43358F] hover:text-[#43358F] disabled:opacity-40"
            >
              <ChevronLeft className="size-4" /> Prev
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E0E0E0] px-3 py-1.5 text-sm font-medium text-[#666] transition hover:border-[#43358F] hover:text-[#43358F] disabled:opacity-40"
            >
              Next <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="text-base font-bold text-[#090909]">Delete blog post?</h3>
            <p className="mt-2 text-sm text-[#666]">
              Delete <strong>&ldquo;{confirmDelete.title}&rdquo;</strong>? This cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="rounded-lg border border-[#E0E0E0] px-4 py-2 text-sm font-semibold text-[#666] hover:bg-[#F5F5F5]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(confirmDelete._id)}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleting ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium shadow-xl ${
            toast.type === 'success'
              ? 'border-green-200 bg-green-50 text-green-800'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {toast.type === 'success' ? '✓' : '!'} {toast.msg}
        </div>
      )}
    </div>
  );
}
