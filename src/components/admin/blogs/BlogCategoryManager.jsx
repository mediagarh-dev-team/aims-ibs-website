'use client';

/**
 * BlogCategoryManager.jsx
 *
 * Manages blog categories: list, create, edit inline, delete with confirm.
 */

import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Check, X, Loader2, Tag, ToggleLeft, ToggleRight } from 'lucide-react';
import { useAdminAuth } from '../AdminAuthProvider';

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/--+/g, '-');
}

function StatusBadge({ active }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
        active ? 'bg-green-50 text-green-700' : 'bg-[#F5F5F5] text-[#999]'
      }`}
    >
      {active ? 'Active' : 'Inactive'}
    </span>
  );
}

export default function BlogCategoryManager() {
  const { getToken, loading: authLoading } = useAdminAuth();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  /* ── new category form ── */
  const [newName, setNewName] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [creating, setCreating] = useState(false);

  /* ── inline edit ── */
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);

  /* ── delete confirm ── */
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  /* ── toast ── */
  const [toast, setToast] = useState(null);

  function showToast(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  async function fetchCategories() {
    if (authLoading) return;
    setLoading(true);
    try {
      const res = await fetch('/api/admin/blogs/categories', {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const json = await res.json();
      if (json.success) setCategories(json.data);
      else setError(json.message || 'Failed to load');
    } catch {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoading]);

  /* ── auto-slug from name in create form ── */
  function handleNewNameChange(val) {
    setNewName(val);
    setNewSlug(slugify(val));
  }

  async function handleCreate(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    setCreating(true);
    try {
      const res = await fetch('/api/admin/blogs/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ name: newName.trim(), description: newDesc.trim() }),
      });
      const json = await res.json();
      if (json.success) {
        setCategories((prev) => [...prev, json.data].sort((a, b) => a.name.localeCompare(b.name)));
        setNewName('');
        setNewSlug('');
        setNewDesc('');
        showToast('Category created');
      } else {
        showToast(json.message || 'Failed to create', 'error');
      }
    } catch {
      showToast('Network error', 'error');
    } finally {
      setCreating(false);
    }
  }

  function startEdit(cat) {
    setEditId(cat._id);
    setEditForm({ name: cat.name, slug: cat.slug, description: cat.description || '', isActive: cat.isActive });
  }

  function handleEditNameChange(val) {
    setEditForm((prev) => ({ ...prev, name: val, slug: slugify(val) }));
  }

  async function handleSaveEdit() {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/blogs/categories/${editId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify(editForm),
      });
      const json = await res.json();
      if (json.success) {
        setCategories((prev) =>
          prev.map((c) => (c._id === editId ? json.data : c)).sort((a, b) => a.name.localeCompare(b.name)),
        );
        setEditId(null);
        showToast('Category updated');
      } else {
        showToast(json.message || 'Failed to save', 'error');
      }
    } catch {
      showToast('Network error', 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleActive(cat) {
    try {
      const res = await fetch(`/api/admin/blogs/categories/${cat._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ isActive: !cat.isActive }),
      });
      const json = await res.json();
      if (json.success) {
        setCategories((prev) => prev.map((c) => (c._id === cat._id ? json.data : c)));
      } else {
        showToast(json.message || 'Failed', 'error');
      }
    } catch {
      showToast('Network error', 'error');
    }
  }

  async function handleDelete(id) {
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/blogs/categories/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const json = await res.json();
      if (json.success) {
        setCategories((prev) => prev.filter((c) => c._id !== id));
        showToast('Category deleted');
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

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#090909]">Blog Categories</h1>
          <p className="mt-0.5 text-sm text-[#888]">Manage the taxonomy for your blog posts</p>
        </div>
      </div>

      {/* Create form */}
      <div className="rounded-2xl border border-[#EBEBEB] bg-white p-5 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-[#090909]">
          <Plus className="size-4 text-[#43358F]" />
          New Category
        </h2>
        <form onSubmit={handleCreate} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#555]">Name *</label>
              <input
                value={newName}
                onChange={(e) => handleNewNameChange(e.target.value)}
                placeholder="e.g. Career Guidance"
                required
                className="w-full rounded-lg border border-[#E0E0E0] bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#43358F] focus:ring-2 focus:ring-[#43358F]/15"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#555]">Slug</label>
              <input
                value={newSlug}
                onChange={(e) => setNewSlug(e.target.value)}
                placeholder="auto-generated"
                className="w-full rounded-lg border border-[#E0E0E0] bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#43358F] focus:ring-2 focus:ring-[#43358F]/15"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#555]">
              Description
            </label>
            <input
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Optional description"
              className="w-full rounded-lg border border-[#E0E0E0] bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#43358F] focus:ring-2 focus:ring-[#43358F]/15"
            />
          </div>
          <button
            type="submit"
            disabled={creating || !newName.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#43358F] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#392b77] disabled:opacity-60"
          >
            {creating ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
            Create Category
          </button>
        </form>
      </div>

      {/* Category list */}
      <div className="rounded-2xl border border-[#EBEBEB] bg-white shadow-sm">
        <div className="border-b border-[#F5F5F5] px-5 py-4">
          <h2 className="flex items-center gap-2 text-sm font-bold text-[#090909]">
            <Tag className="size-4 text-[#43358F]" />
            All Categories
            <span className="ml-auto rounded-full bg-[#F5F5F5] px-2 py-0.5 text-[11px] font-semibold text-[#888]">
              {categories.length}
            </span>
          </h2>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="size-6 animate-spin text-[#43358F]" />
          </div>
        ) : error ? (
          <div className="px-5 py-10 text-center text-sm text-red-600">{error}</div>
        ) : categories.length === 0 ? (
          <div className="px-5 py-10 text-center text-sm text-[#999]">No categories yet. Create one above.</div>
        ) : (
          <div className="divide-y divide-[#F5F5F5]">
            {categories.map((cat) =>
              editId === cat._id ? (
                /* ── Inline edit row ── */
                <div key={cat._id} className="bg-[#FAFAFC] p-4 space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#555]">
                        Name
                      </label>
                      <input
                        value={editForm.name}
                        onChange={(e) => handleEditNameChange(e.target.value)}
                        className="w-full rounded-lg border border-[#43358F]/30 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#43358F]/15"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#555]">
                        Slug
                      </label>
                      <input
                        value={editForm.slug}
                        onChange={(e) => setEditForm((p) => ({ ...p, slug: e.target.value }))}
                        className="w-full rounded-lg border border-[#43358F]/30 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#43358F]/15"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#555]">
                      Description
                    </label>
                    <input
                      value={editForm.description}
                      onChange={(e) => setEditForm((p) => ({ ...p, description: e.target.value }))}
                      className="w-full rounded-lg border border-[#43358F]/30 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#43358F]/15"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-sm text-[#555]">
                      <input
                        type="checkbox"
                        checked={editForm.isActive}
                        onChange={(e) => setEditForm((p) => ({ ...p, isActive: e.target.checked }))}
                        className="accent-[#43358F]"
                      />
                      Active
                    </label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setEditId(null)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E0E0E0] px-3 py-1.5 text-xs font-semibold text-[#666] hover:bg-[#F5F5F5]"
                      >
                        <X className="size-3.5" /> Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveEdit}
                        disabled={saving}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#43358F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#392b77] disabled:opacity-60"
                      >
                        {saving ? <Loader2 className="size-3.5 animate-spin" /> : <Check className="size-3.5" />}
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* ── Normal row ── */
                <div key={cat._id} className="flex items-center gap-3 px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-[#090909] text-sm">{cat.name}</span>
                      <StatusBadge active={cat.isActive} />
                    </div>
                    <div className="mt-0.5 flex items-center gap-3 text-[11px] text-[#999]">
                      <span className="font-mono">{cat.slug}</span>
                      {cat.description && <span className="truncate max-w-[200px]">{cat.description}</span>}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    {/* Toggle active */}
                    <button
                      type="button"
                      onClick={() => handleToggleActive(cat)}
                      title={cat.isActive ? 'Deactivate' : 'Activate'}
                      className="grid size-8 place-items-center rounded-lg text-[#BBBBBB] transition hover:bg-[#F5F5FA] hover:text-[#43358F]"
                    >
                      {cat.isActive ? (
                        <ToggleRight className="size-4 text-[#43358F]" />
                      ) : (
                        <ToggleLeft className="size-4" />
                      )}
                    </button>
                    {/* Edit */}
                    <button
                      type="button"
                      onClick={() => startEdit(cat)}
                      className="grid size-8 place-items-center rounded-lg text-[#BBBBBB] transition hover:bg-[#F5F5FA] hover:text-[#43358F]"
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    {/* Delete */}
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(cat)}
                      className="grid size-8 place-items-center rounded-lg text-[#BBBBBB] transition hover:bg-red-50 hover:text-red-500"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              ),
            )}
          </div>
        )}
      </div>

      {/* Delete confirm modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="text-base font-bold text-[#090909]">Delete category?</h3>
            <p className="mt-2 text-sm text-[#666]">
              Delete <strong>{confirmDelete.name}</strong>? This cannot be undone. Blogs in this category will not be
              deleted, but the association will be removed.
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
