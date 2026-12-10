'use client';

/**
 * BlogEditor.jsx
 *
 * Full blog create / edit form.
 * Receives initialData (or null for new) and an optional id for PUT vs POST.
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { Save, Eye, Loader2, AlertCircle, CheckCircle2, Plus, Trash2, ChevronDown, X } from 'lucide-react';
import { useAdminAuth } from '../AdminAuthProvider';
import { Field, TextInput, TextArea, Toggle, ImageUpload, ListEditor } from '../fields';

/* Dynamically import TipTap to avoid SSR issues */
const TipTapEditor = dynamic(() => import('./TipTapEditor'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[400px] items-center justify-center rounded-xl border border-[#E0E0E0] bg-[#FAFAFC]">
      <Loader2 className="size-6 animate-spin text-[#43358F]" />
    </div>
  ),
});

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/--+/g, '-');
}

/* ── Toast ── */
function Toast({ msg, type }) {
  if (!msg) return null;
  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium shadow-xl ${
        type === 'success' ? 'border-green-200 bg-green-50 text-green-800' : 'border-red-200 bg-red-50 text-red-800'
      }`}
    >
      {type === 'success' ? <CheckCircle2 className="size-4" /> : <AlertCircle className="size-4" />}
      {msg}
    </div>
  );
}

/* ── Section accordion (matches HomePageEditor pattern) ── */
function Section({ title, icon, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="scroll-mt-[128px] overflow-clip rounded-2xl border border-[#EBEBEB] bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={[
          'flex w-full items-center justify-between gap-3 border-b border-[#F5F5F5] px-4 py-3.5',
          open ? 'sticky top-[64px] z-10 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]' : 'bg-white',
        ].join(' ')}
      >
        <span className="flex items-center gap-3">
          {icon && (
            <span
              className={`grid size-8 shrink-0 place-items-center rounded-lg text-base ${
                open ? 'bg-[#43358F] text-white' : 'bg-[#43358F]/8 text-[#43358F]'
              }`}
            >
              {icon}
            </span>
          )}
          <span className="text-sm font-bold text-[#090909]">{title}</span>
        </span>
        <ChevronDown className={`size-4 shrink-0 text-[#999] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="space-y-4 p-4">{children}</div>}
    </section>
  );
}

/* ── Default form state ── */
function emptyBlog() {
  return {
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    coverImage: { url: '', publicId: '', alt: '' },
    categories: [],
    tags: [],
    author: 'Team AIMS IBS',
    readTime: '',
    isFeatured: false,
    isPublished: false,
    faqs: [],
    seo: { metaTitle: '', metaDescription: '', metaKeywords: '', ogImage: { url: '', publicId: '', alt: '' } },
  };
}

export default function BlogEditor({ initialData, blogId }) {
  const router = useRouter();
  const { getToken } = useAdminAuth();

  const [form, setForm] = useState(() => {
    if (!initialData) return emptyBlog();
    return {
      ...emptyBlog(),
      ...initialData,
      categories: (initialData.categories || []).map((c) => (typeof c === 'object' ? c._id : c)),
      tags: initialData.tags || [],
      seo: { ...emptyBlog().seo, ...(initialData.seo || {}) },
      coverImage: initialData.coverImage || { url: '', publicId: '', alt: '' },
    };
  });

  const [availableCategories, setAvailableCategories] = useState([]);
  const [tagsInput, setTagsInput] = useState((initialData?.tags || []).join(', '));
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(!!blogId);

  const initialRef = useRef(JSON.stringify(form));
  const [dirty, setDirty] = useState(false);

  /* Track dirty state */
  useEffect(() => {
    setDirty(JSON.stringify(form) !== initialRef.current);
  }, [form]);

  /* Fetch categories */
  useEffect(() => {
    fetch('/api/admin/blogs/categories', { headers: { Authorization: `Bearer ${getToken()}` } })
      .then((r) => r.json())
      .then((j) => {
        if (j.success) setAvailableCategories(j.data);
      })
      .catch(() => {});
  }, [getToken]);

  function showToast(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  }

  /* ── Field helpers ── */
  function set(key, value) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  function setSeo(key, value) {
    setForm((p) => ({ ...p, seo: { ...p.seo, [key]: value } }));
  }

  /* ── Auto-slug from title ── */
  function handleTitleChange(val) {
    set('title', val);
    if (!slugManuallyEdited) {
      set('slug', slugify(val));
    }
  }

  /* ── Tags helper ── */
  function handleTagsBlur() {
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    set('tags', tags);
  }

  /* ── Category toggle ── */
  function toggleCategory(id) {
    set(
      'categories',
      form.categories.includes(id) ? form.categories.filter((c) => c !== id) : [...form.categories, id],
    );
  }

  /* ── Save / Publish ── */
  const handleSave = useCallback(
    async (publish = false) => {
      if (!form.title.trim()) {
        showToast('Title is required', 'error');
        return;
      }
      if (!form.slug.trim()) {
        showToast('Slug is required', 'error');
        return;
      }

      setSaving(true);
      const payload = { ...form };
      if (publish) {
        payload.isPublished = true;
        if (!payload.publishedAt) payload.publishedAt = new Date().toISOString();
      }

      try {
        const url = blogId ? `/api/admin/blogs/${blogId}` : '/api/admin/blogs';
        const method = blogId ? 'PUT' : 'POST';

        const res = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
          body: JSON.stringify(payload),
        });
        const json = await res.json();

        if (json.success) {
          initialRef.current = JSON.stringify(form);
          setDirty(false);
          showToast(publish ? 'Blog published!' : 'Draft saved!');
          if (!blogId) {
            // redirect to edit page
            setTimeout(() => router.push(`/admin/blogs/${json.data._id}/edit`), 800);
          }
        } else {
          showToast(json.message || 'Failed to save', 'error');
        }
      } catch {
        showToast('Network error', 'error');
      } finally {
        setSaving(false);
      }
    },
    [form, blogId, getToken, router],
  );

  return (
    <div className="space-y-5">
      {/* Sticky top bar */}
      <div className="sticky top-[64px] z-20 flex items-center justify-between gap-3 rounded-2xl border border-[#EBEBEB] bg-white px-4 py-3 shadow-sm">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-sm font-bold text-[#090909] truncate">
            {form.title || (blogId ? 'Edit Blog' : 'New Blog')}
          </span>
          {dirty && (
            <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-bold uppercase text-amber-700">
              Unsaved
            </span>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleSave(false)}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E0E0E0] px-3.5 py-2 text-xs font-semibold text-[#333] transition hover:border-[#43358F] hover:text-[#43358F] disabled:opacity-60"
          >
            {saving ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => handleSave(true)}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#43358F] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#392b77] disabled:opacity-60"
          >
            {saving ? <Loader2 className="size-3.5 animate-spin" /> : <Eye className="size-3.5" />}
            Publish
          </button>
        </div>
      </div>

      {/* Core info */}
      <Section title="Basic Details" icon="📝" defaultOpen>
        <Field label="Title *">
          <TextInput value={form.title} onChange={handleTitleChange} placeholder="Enter blog title…" />
        </Field>
        <Field label="Slug *">
          <div className="flex items-center gap-2">
            <input
              value={form.slug}
              onChange={(e) => {
                set('slug', e.target.value);
                setSlugManuallyEdited(true);
              }}
              placeholder="url-friendly-slug"
              className="flex-1 rounded-lg border border-[#E0E0E0] bg-white px-3 py-2.5 text-sm font-mono text-[#111] outline-none transition focus:border-[#43358F] focus:ring-2 focus:ring-[#43358F]/15"
            />
            <button
              type="button"
              onClick={() => {
                set('slug', slugify(form.title));
                setSlugManuallyEdited(false);
              }}
              className="rounded-lg border border-[#E0E0E0] px-3 py-2.5 text-xs font-semibold text-[#666] hover:border-[#43358F] hover:text-[#43358F]"
            >
              Auto
            </button>
          </div>
        </Field>
        <Field label="Excerpt">
          <TextArea value={form.excerpt} onChange={(v) => set('excerpt', v)} placeholder="Short summary…" rows={3} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Author">
            <TextInput value={form.author} onChange={(v) => set('author', v)} placeholder="Team AIMS IBS" />
          </Field>
          <Field label="Read Time">
            <TextInput value={form.readTime} onChange={(v) => set('readTime', v)} placeholder="5 min read" />
          </Field>
        </div>
        <div className="flex gap-8">
          <Field label="Featured">
            <Toggle checked={form.isFeatured} onChange={(v) => set('isFeatured', v)} label="Mark as featured" />
          </Field>
          <Field label="Published">
            <Toggle checked={form.isPublished} onChange={(v) => set('isPublished', v)} label="Publish immediately" />
          </Field>
        </div>
      </Section>

      {/* Cover image */}
      <Section title="Cover Image" icon="🖼️">
        <ImageUpload
          value={form.coverImage}
          onChange={(v) => set('coverImage', v)}
          folder="blogs/covers"
          variant="landscape"
        />
      </Section>

      {/* Categories & Tags */}
      <Section title="Categories &amp; Tags" icon="🏷️">
        <Field label="Categories">
          {availableCategories.length === 0 ? (
            <p className="text-xs text-[#999]">No categories yet — create some in Blog → Categories</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {availableCategories.map((cat) => {
                const checked = form.categories.includes(cat._id);
                return (
                  <button
                    key={cat._id}
                    type="button"
                    onClick={() => toggleCategory(cat._id)}
                    className={[
                      'rounded-full px-3 py-1 text-xs font-semibold transition',
                      checked
                        ? 'bg-[#43358F] text-white'
                        : 'border border-[#E0E0E0] text-[#555] hover:border-[#43358F] hover:text-[#43358F]',
                    ].join(' ')}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          )}
        </Field>

        <Field label="Tags" hint="Comma-separated e.g. MBA, Career, Tips">
          <input
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            onBlur={handleTagsBlur}
            placeholder="MBA, Career, Tips"
            className="w-full rounded-lg border border-[#E0E0E0] bg-white px-3 py-2.5 text-sm text-[#111] outline-none transition focus:border-[#43358F] focus:ring-2 focus:ring-[#43358F]/15"
          />
          {form.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {form.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full bg-[#43358F]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#43358F]"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => {
                      const tags = form.tags.filter((t) => t !== tag);
                      set('tags', tags);
                      setTagsInput(tags.join(', '));
                    }}
                    className="hover:text-red-500"
                  >
                    <X className="size-2.5" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </Field>
      </Section>

      {/* Content editor */}
      <Section title="Content" icon="✍️" defaultOpen>
        <TipTapEditor value={form.content} onChange={(v) => set('content', v)} />
      </Section>

      {/* FAQs */}
      <Section title="FAQs" icon="❓">
        <ListEditor
          items={form.faqs}
          onChange={(v) => set('faqs', v)}
          createItem={() => ({ q: '', a: '' })}
          addLabel="Add FAQ"
          render={(item, patch) => (
            <div className="space-y-2">
              <Field label="Question">
                <TextInput value={item.q} onChange={(v) => patch({ q: v })} placeholder="Enter question…" />
              </Field>
              <Field label="Answer">
                <TextArea value={item.a} onChange={(v) => patch({ a: v })} placeholder="Enter answer…" rows={3} />
              </Field>
            </div>
          )}
        />
      </Section>

      {/* SEO */}
      <Section title="SEO" icon="🔍">
        <Field label="Meta Title">
          <TextInput value={form.seo.metaTitle} onChange={(v) => setSeo('metaTitle', v)} placeholder="SEO title…" />
        </Field>
        <Field label="Meta Description">
          <TextArea
            value={form.seo.metaDescription}
            onChange={(v) => setSeo('metaDescription', v)}
            placeholder="SEO description (up to 160 chars)…"
            rows={3}
          />
        </Field>
        <Field label="Meta Keywords" hint="Comma-separated">
          <TextInput
            value={form.seo.metaKeywords}
            onChange={(v) => setSeo('metaKeywords', v)}
            placeholder="keyword1, keyword2…"
          />
        </Field>
        <Field label="OG Image">
          <ImageUpload
            value={form.seo.ogImage}
            onChange={(v) => setSeo('ogImage', v)}
            folder="blogs/seo"
            variant="landscape"
          />
        </Field>
      </Section>

      <Toast msg={toast?.msg} type={toast?.type} />
    </div>
  );
}
