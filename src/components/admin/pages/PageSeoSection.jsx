'use client';

/**
 * PageSeoSection.jsx
 *
 * Drop-in SEO accordion section for any page editor.
 * Renders as the last Section — same sticky header + save button pattern.
 *
 * Usage:
 *   <PageSeoSection slug="home"       pageName="Home Page"        pagePath="/" />
 *   <PageSeoSection slug="aims-ibs-family" pageName="AIMS IBS Family" pagePath="/aims-ibs-family" />
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import { Save, ChevronDown, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAdminAuth } from '../AdminAuthProvider';
import { Field, TextInput, TextArea, Toggle, ImageUpload } from '../fields';

/* ── character counter helper ──────────────────────────────────── */
function charHint(str, max) {
  const len = (str || '').length;
  return `${len}/${max} characters${len > max ? ' — too long!' : ''}`;
}

/* ── inline Toast (used by parent editors — not needed here) ────── */
function InlineToast({ msg, type }) {
  if (!msg) return null;
  return (
    <div
      className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium ${
        type === 'success'
          ? 'border-green-200 bg-green-50 text-green-700'
          : 'border-red-200 bg-red-50 text-red-700'
      }`}
    >
      {type === 'success' ? <CheckCircle2 className="size-3.5" /> : <AlertCircle className="size-3.5" />}
      {msg}
    </div>
  );
}

export default function PageSeoSection({ slug, pageName, pagePath, open, onToggle }) {
  const { getToken } = useAdminAuth();

  const [seoData, setSeoData]   = useState(null);
  const [loading, setLoading]   = useState(false);
  const [saving, setSaving]     = useState(false);
  const [dirty, setDirty]       = useState(false);
  const [toast, setToast]       = useState({ msg: '', type: 'success' });
  const initialRef              = useRef(null);
  const hasFetched              = useRef(false);

  const showToast = useCallback((msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: '', type: 'success' }), 4000);
  }, []);

  /* ── Fetch when section is opened (lazy) ──────────────────── */
  useEffect(() => {
    if (!open || hasFetched.current) return;
    hasFetched.current = true;

    setLoading(true);
    fetch(`/api/admin/seo/${slug}`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    })
      .then((r) => r.json())
      .then((json) => {
        const data = json.data ?? {
          slug,
          pageName,
          title: '',
          description: '',
          keywords: '',
          ogImage: { url: '', publicId: '', alt: '' },
          canonicalPath: pagePath,
          index: true,
          isActive: true,
        };
        setSeoData(data);
        initialRef.current = JSON.stringify(data);
      })
      .catch(() => showToast('Failed to load SEO data', 'error'))
      .finally(() => setLoading(false));
  }, [open, slug, pageName, pagePath, getToken, showToast]);

  /* ── Dirty tracking ───────────────────────────────────────── */
  useEffect(() => {
    if (initialRef.current === null || !seoData) return;
    setDirty(JSON.stringify(seoData) !== initialRef.current);
  }, [seoData]);

  const set = (k, v) => setSeoData((prev) => ({ ...prev, [k]: v }));

  /* ── Save ─────────────────────────────────────────────────── */
  const handleSave = async () => {
    if (!seoData) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/seo/${slug}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ ...seoData, pageName }),
      });
      const json = await res.json();
      if (json.success) {
        setSeoData(json.data);
        initialRef.current = JSON.stringify(json.data);
        setDirty(false);
        showToast('SEO saved ✅');
      } else {
        showToast(json.message || 'Save failed', 'error');
      }
    } catch {
      showToast('Network error', 'error');
    } finally {
      setSaving(false);
    }
  };

  const titleLen = charHint(seoData?.title, 60);
  const descLen  = charHint(seoData?.description, 160);

  return (
    <section
      id={`seo-${slug}`}
      className="scroll-mt-[128px] overflow-clip rounded-2xl border border-[#EBEBEB] bg-white shadow-sm"
    >
      {/* ── Sticky header ─────────────────────────────────────── */}
      <div
        className={[
          'flex items-center justify-between gap-3 border-b border-[#F5F5F5] px-4 py-3',
          open
            ? 'sticky top-[64px] z-10 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]'
            : 'bg-white',
        ].join(' ')}
      >
        <button
          type="button"
          onClick={onToggle}
          className="flex flex-1 items-center gap-2.5 text-left"
        >
          <span
            className={[
              'grid size-8 shrink-0 place-items-center rounded-lg text-base transition',
              open ? 'bg-[#43358F] text-white' : 'bg-[#43358F]/8 text-[#43358F]',
            ].join(' ')}
          >
            🔍
          </span>
          <span className="text-sm font-bold text-[#090909]">SEO Settings</span>
          {dirty && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-bold uppercase text-amber-700">
              Unsaved
            </span>
          )}
          <ChevronDown
            className={`ml-auto size-4 shrink-0 text-[#999] transition-transform duration-200 ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

        <button
          type="button"
          onClick={handleSave}
          disabled={saving || !dirty}
          title={dirty ? 'Save SEO settings' : 'No unsaved changes'}
          className={[
            'inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition',
            dirty
              ? 'bg-[#43358F] text-white hover:bg-[#392b77]'
              : 'cursor-not-allowed bg-[#F5F5F5] text-[#BBB]',
          ].join(' ')}
        >
          {saving ? <Loader2 className="size-3 animate-spin" /> : <Save className="size-3" />}
          Save
        </button>
      </div>

      {/* ── Body ──────────────────────────────────────────────── */}
      <div className={open ? 'block' : 'hidden'}>
        {loading && (
          <div className="flex h-32 items-center justify-center text-[#999]">
            <Loader2 className="size-5 animate-spin" />
          </div>
        )}

        {!loading && seoData && (
          <div className="space-y-4 p-4">
            {/* Toast inline */}
            {toast.msg && <InlineToast msg={toast.msg} type={toast.type} />}

            <Field label="Page Title" hint={titleLen}>
              <TextInput
                value={seoData.title}
                onChange={(v) => set('title', v)}
                placeholder="MBA & PGDM in Bangalore | AIMS IBS"
              />
            </Field>

            <Field label="Meta Description" hint={descLen}>
              <TextArea
                value={seoData.description}
                onChange={(v) => set('description', v)}
                placeholder="AIMS IBS is a top-ranked business school in Bangalore…"
                rows={3}
              />
            </Field>

            <Field label="Keywords" hint="Comma-separated">
              <TextInput
                value={seoData.keywords}
                onChange={(v) => set('keywords', v)}
                placeholder="MBA Bangalore, PGDM Bangalore, business school"
              />
            </Field>

            <Field label="Canonical Path">
              <TextInput
                value={seoData.canonicalPath}
                onChange={(v) => set('canonicalPath', v)}
                placeholder="/"
              />
            </Field>

            <Field label="OG / Social Share Image" hint="1200×630px recommended">
              <ImageUpload
                value={seoData.ogImage}
                onChange={(v) => set('ogImage', v)}
                folder="aims-ibs/seo"
                variant="landscape"
              />
            </Field>

            <div className="flex flex-wrap gap-6">
              <Toggle
                checked={!!seoData.index}
                onChange={(v) => set('index', v)}
                label="Index this page"
              />
              <Toggle
                checked={!!seoData.isActive}
                onChange={(v) => set('isActive', v)}
                label="SEO override active"
              />
            </div>

            {/* Google preview */}
            <div className="rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] p-4">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wide text-[#999]">
                Google Preview
              </p>
              <p className="truncate text-[17px] font-normal text-blue-700 hover:underline">
                {seoData.title || 'Page Title'}
              </p>
              <p className="mt-0.5 text-xs text-green-700">
                https://www.aimsibs.com{seoData.canonicalPath || pagePath}
              </p>
              <p className="mt-1 line-clamp-2 text-sm text-[#555]">
                {seoData.description || 'Meta description will appear here…'}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
