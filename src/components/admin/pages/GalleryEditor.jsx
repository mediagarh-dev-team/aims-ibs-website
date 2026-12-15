'use client';

/**
 * GalleryEditor.jsx
 *
 * Section-level saving, same accordion + sticky-header pattern as HomePageEditor.
 * Sections: Banner · Section Heading · one accordion per category (images grid)
 * + "Add Category" + SEO.
 */

import { useEffect, useState, useCallback, useRef } from 'react';
import { Save, Eye, AlertCircle, CheckCircle2, Loader2, ChevronDown, Plus, Trash2 } from 'lucide-react';
import { useAdminAuth } from '../AdminAuthProvider';
import { Field, TextInput, TextArea, ImageUpload } from '../fields';
import PageSeoSection from './PageSeoSection';

/* ── Toast ───────────────────────────────────────────────────── */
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

/* ── Section wrapper (same as HomePageEditor) ────────────────── */
function Section({ id, title, icon, onSave, sectionKey, sectionData, open, onToggle, children }) {
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const initialRef = useRef(null);

  useEffect(() => {
    if (initialRef.current === null) {
      initialRef.current = JSON.stringify(sectionData);
    } else {
      setDirty(JSON.stringify(sectionData) !== initialRef.current);
    }
  }, [sectionData]);

  const handleSave = async () => {
    setSaving(true);
    const ok = await onSave(sectionKey, sectionData);
    if (ok) {
      initialRef.current = JSON.stringify(sectionData);
      setDirty(false);
    }
    setSaving(false);
  };

  return (
    <section id={id} className="scroll-mt-[128px] overflow-clip rounded-2xl border border-[#EBEBEB] bg-white shadow-sm">
      <div
        className={[
          'flex items-center justify-between gap-3 border-b border-[#F5F5F5] px-4 py-3',
          open ? 'sticky top-[64px] z-10 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]' : 'bg-white',
        ].join(' ')}
      >
        <button type="button" onClick={onToggle} className="flex flex-1 items-center gap-2.5 text-left">
          {icon && (
            <span
              className={[
                'grid size-8 shrink-0 place-items-center rounded-lg text-base transition',
                open ? 'bg-[#43358F] text-white' : 'bg-[#43358F]/8 text-[#43358F]',
              ].join(' ')}
            >
              {icon}
            </span>
          )}
          <span className="text-sm font-bold text-[#090909]">{title}</span>
          {dirty && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-bold uppercase text-amber-700">
              Unsaved
            </span>
          )}
          <ChevronDown
            className={`ml-auto size-4 shrink-0 text-[#999] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving || !dirty}
          title={dirty ? `Save "${title}"` : 'No unsaved changes'}
          className={[
            'inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition',
            dirty ? 'bg-[#43358F] text-white hover:bg-[#392b77]' : 'cursor-not-allowed bg-[#F5F5F5] text-[#BBB]',
          ].join(' ')}
        >
          {saving ? <Loader2 className="size-3 animate-spin" /> : <Save className="size-3" />}
          Save
        </button>
      </div>
      <div className={open ? 'block' : 'hidden'}>
        <div className="space-y-4 p-4">{children}</div>
      </div>
    </section>
  );
}

/* ── Top publish bar (same as HomePageEditor) ─────────────────── */
function TopBar({ isPublished, onPublish, publishing }) {
  return (
    <div className="flex h-14 items-center justify-between gap-3 rounded-xl border border-[#EBEBEB] bg-white/95 px-4 shadow-sm backdrop-blur">
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold text-[#090909]">Gallery Page</span>
        {isPublished ? (
          <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold uppercase text-green-700">
            Live
          </span>
        ) : (
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-700">
            Draft
          </span>
        )}
      </div>
      <div className="flex items-center gap-2 text-[11px] text-[#999]">
        <span>Each section has its own Save →</span>
        <button
          type="button"
          onClick={onPublish}
          disabled={publishing}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#43358F] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#392b77] disabled:opacity-60"
        >
          {publishing ? <Loader2 className="size-3.5 animate-spin" /> : <Eye className="size-3.5" />}
          {isPublished ? 'Unpublish' : 'Publish'}
        </button>
      </div>
    </div>
  );
}

/* ── Banner form ─────────────────────────────────────────────── */
function BannerForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });
  return (
    <>
      <Field label="Banner Image">
        <div className="w-[240px]">
          <ImageUpload
            value={data?.image}
            onChange={(v) => set('image', v)}
            folder="aims-ibs/gallery"
            variant="landscape"
          />
        </div>
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Heading Line 1">
          <TextInput value={data?.lineOne} onChange={(v) => set('lineOne', v)} placeholder="AIMS IBS" />
        </Field>
        <Field label="Heading Line 2 (HTML allowed)">
          <TextInput
            value={data?.lineTwo}
            onChange={(v) => set('lineTwo', v)}
            placeholder="&lt;b&gt;Gallery&lt;/b&gt;"
          />
        </Field>
      </div>
      <Field label="Description">
        <TextArea value={data?.description} onChange={(v) => set('description', v)} rows={2} />
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Primary CTA Label">
          <TextInput value={data?.primaryCtaLabel} onChange={(v) => set('primaryCtaLabel', v)} />
        </Field>
        <Field label="Primary CTA Link">
          <TextInput value={data?.primaryCtaHref} onChange={(v) => set('primaryCtaHref', v)} />
        </Field>
        <Field label="Secondary CTA Label">
          <TextInput value={data?.secondaryCtaLabel} onChange={(v) => set('secondaryCtaLabel', v)} />
        </Field>
        <Field label="Secondary CTA Link">
          <TextInput value={data?.secondaryCtaHref} onChange={(v) => set('secondaryCtaHref', v)} />
        </Field>
      </div>
    </>
  );
}

/* ── Section heading form ─────────────────────────────────────── */
function HeadingForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Heading (light)">
          <TextInput value={data?.headingLight} onChange={(v) => set('headingLight', v)} />
        </Field>
        <Field label="Heading (bold / italic)">
          <TextInput value={data?.headingBold} onChange={(v) => set('headingBold', v)} />
        </Field>
      </div>
      <Field label="Sub-text">
        <TextArea value={data?.subtext} onChange={(v) => set('subtext', v)} rows={3} />
      </Field>
    </>
  );
}

/* ── One category form: name + image grid ────────────────────── */
function CategoryForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });

  const moveImg = (i, dir) => {
    const arr = [...(data?.images || [])];
    const j = i + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    set('images', arr);
  };
  const removeImg = (i) =>
    set(
      'images',
      (data?.images || []).filter((_, idx) => idx !== i),
    );
  const addImg = () => set('images', [...(data?.images || []), { url: '', publicId: '', alt: '' }]);

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Category Name">
          <TextInput value={data?.name} onChange={(v) => set('name', v)} />
        </Field>
        <Field label="Slug (tab id)">
          <TextInput value={data?.slug} onChange={(v) => set('slug', v)} placeholder="club-activities" />
        </Field>
      </div>

      <Field
        label={`Images (${(data?.images || []).length})`}
        hint="Upload or paste a static path like images/gallery/club-img-1.webp"
      >
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {(data?.images || []).map((img, i) => (
            <div key={i} className="flex flex-col gap-1 rounded-xl border border-[#EBEBEB] bg-[#FAFAFC] p-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase text-[#999]">#{i + 1}</span>
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => moveImg(i, -1)}
                    aria-label="Move left"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#999] hover:bg-[#43358F]/10 hover:text-[#43358F]"
                  >
                    <ChevronDown className="size-3 rotate-90" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveImg(i, 1)}
                    aria-label="Move right"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#999] hover:bg-[#43358F]/10 hover:text-[#43358F]"
                  >
                    <ChevronDown className="size-3 -rotate-90" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeImg(i)}
                    aria-label="Remove"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#CCC] hover:bg-red-50 hover:text-red-500"
                  >
                    ×
                  </button>
                </div>
              </div>
              <TextInput
                value={img?.url || ''}
                onChange={(v) =>
                  set(
                    'images',
                    (data?.images || []).map((it, idx) => (idx === i ? { ...it, url: v } : it)),
                  )
                }
                placeholder="images/gallery/…"
              />
              <ImageUpload
                value={img}
                onChange={(v) =>
                  set(
                    'images',
                    (data?.images || []).map((it, idx) => (idx === i ? { ...it, ...v } : it)),
                  )
                }
                folder="aims-ibs/gallery"
                variant="square"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={addImg}
            className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#DDD] text-[#CCC] transition hover:border-[#43358F]/40 hover:bg-[#F8F7FF] hover:text-[#43358F]"
          >
            <Plus className="size-5" />
            <span className="text-[10px] font-semibold">Add Image</span>
          </button>
        </div>
      </Field>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════
   Main editor
   ═══════════════════════════════════════════════════════════════ */
export default function GalleryEditor() {
  const { getToken } = useAdminAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [toast, setToast] = useState({ msg: '', type: 'success' });
  const [openSection, setOpenSection] = useState('banner');
  const [newCatName, setNewCatName] = useState('');

  const showToast = useCallback((msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: '', type: 'success' }), 4000);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/admin/pages/gallery', { headers: { Authorization: `Bearer ${getToken()}` } });
        const json = await res.json();
        if (json.success) setData(json.data);
        else showToast('Failed to load gallery data', 'error');
      } catch {
        showToast('Could not connect to server', 'error');
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateSection = useCallback((section, value) => {
    setData((prev) => ({ ...prev, [section]: value }));
  }, []);

  const saveSection = useCallback(
    async (section, sectionData) => {
      try {
        const res = await fetch('/api/admin/pages/gallery', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
          body: JSON.stringify({ section, data: sectionData }),
        });
        const json = await res.json();
        if (json.success) {
          showToast(`"${section}" saved ✅`);
          return true;
        }
        showToast(json.message || 'Save failed', 'error');
        return false;
      } catch {
        showToast('Network error', 'error');
        return false;
      }
    },
    [getToken, showToast],
  );

  const togglePublish = async () => {
    setPublishing(true);
    try {
      const newState = !data.isPublished;
      const res = await fetch('/api/admin/pages/gallery', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ section: 'isPublished', data: newState }),
      });
      const json = await res.json();
      if (json.success) {
        setData((prev) => ({ ...prev, isPublished: newState }));
        showToast(newState ? '🚀 Gallery is live!' : '📦 Gallery unpublished');
      } else showToast(json.message || 'Failed', 'error');
    } catch {
      showToast('Network error', 'error');
    } finally {
      setPublishing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-[#999]">
        <Loader2 className="size-6 animate-spin" />
      </div>
    );
  }
  if (!data) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        Could not load gallery data. Check your database connection.
      </div>
    );
  }

  const categories = data.categories || [];

  /* Category CRUD works on the whole array — one Save per category keeps
     section-level dirty tracking, so we patch only that category's slice
     by replacing the whole categories array on save. */
  const patchCategory = (idx, value) => {
    const next = categories.map((c, i) => (i === idx ? value : c));
    updateSection('categories', next);
  };

  const addCategory = () => {
    const name = newCatName.trim();
    if (!name) return;
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    updateSection('categories', [...categories, { name, slug, images: [] }]);
    setNewCatName('');
    showToast(`Category "${name}" added — now add images and Save it`);
  };

  const removeCategory = (idx) => {
    updateSection(
      'categories',
      categories.filter((_, i) => i !== idx),
    );
    showToast('Category removed locally — open any category and Save to persist (or Save from another section)');
  };

  const openToggle = (key) => () =>
    setOpenSection((prev) => {
      if (prev === key) return null;
      requestAnimationFrame(() => {
        document.getElementById(`sec-${key}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return key;
    });

  return (
    <div className="mx-auto max-w-4xl space-y-4 pb-20">
      <TopBar isPublished={!!data.isPublished} onPublish={togglePublish} publishing={publishing} />

      <Section
        id="sec-banner"
        title="Banner"
        icon="🖼️"
        sectionKey="banner"
        sectionData={data.banner ?? {}}
        onSave={saveSection}
        open={openSection === 'banner'}
        onToggle={openToggle('banner')}
      >
        <BannerForm data={data.banner ?? {}} onChange={(v) => updateSection('banner', v)} />
      </Section>

      <Section
        id="sec-heading"
        title="Section Heading"
        icon="✍️"
        sectionKey="heading"
        sectionData={data.heading ?? {}}
        onSave={saveSection}
        open={openSection === 'heading'}
        onToggle={openToggle('heading')}
      >
        <HeadingForm data={data.heading ?? {}} onChange={(v) => updateSection('heading', v)} />
      </Section>

      {/* ── Categories ─────────────────────────────────────────── */}
      {categories.map((cat, idx) => (
        <div key={cat.slug + idx} className="relative">
          <Section
            id={`sec-cat-${idx}`}
            title={`${cat.name} (${(cat.images || []).length} images)`}
            icon="📁"
            sectionKey="categories"
            sectionData={cat}
            onSave={async (_key, catData) =>
              saveSection(
                'categories',
                categories.map((c, i) => (i === idx ? catData : c)),
              )
            }
            open={openSection === `cat-${idx}`}
            onToggle={openToggle(`cat-${idx}`)}
          >
            <CategoryForm data={cat} onChange={(v) => patchCategory(idx, v)} />
            <button
              type="button"
              onClick={() => removeCategory(idx)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-semibold text-red-600 transition hover:bg-red-100"
            >
              <Trash2 className="size-3.5" /> Delete this category
            </button>
          </Section>
        </div>
      ))}

      {/* Add category */}
      <div className="flex items-end gap-2 rounded-2xl border border-dashed border-[#DDD] bg-white p-4">
        <div className="flex-1">
          <Field label="Add New Category">
            <TextInput value={newCatName} onChange={setNewCatName} placeholder="e.g. Alumni Meet" />
          </Field>
        </div>
        <button
          type="button"
          onClick={addCategory}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#43358F] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#392b77]"
        >
          <Plus className="size-3.5" /> Add Category
        </button>
      </div>

      <PageSeoSection
        slug="gallery"
        pageName="Gallery"
        pagePath="/gallery"
        open={openSection === '__seo__'}
        onToggle={openToggle('__seo__')}
      />

      <Toast msg={toast.msg} type={toast.type} />
    </div>
  );
}
