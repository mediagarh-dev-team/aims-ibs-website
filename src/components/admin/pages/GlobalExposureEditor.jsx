'use client';

/**
 * GlobalExposureEditor.jsx
 *
 * Section-level saving, same accordion + sticky-header pattern as HomePageEditor.
 * Sections: Banner · Journey · Exchange · Credentials · Associations · SEO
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

/* ── Section wrapper (same as HomePageEditor) ─────────────────── */
function Section({ id, title, icon, sectionKey, sectionData, onSave, open, onToggle, children }) {
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const initialRef = useRef(null);

  useEffect(() => {
    if (initialRef.current === null) initialRef.current = JSON.stringify(sectionData);
    else setDirty(JSON.stringify(sectionData) !== initialRef.current);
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
          disabled={saving}
          title="Save this section — always press after uploading images"
          className={[
            'inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition',
            dirty || true ? 'bg-[#43358F] text-white hover:bg-[#392b77]' : 'bg-[#F5F5F5] text-[#BBB]',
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
        <span className="text-sm font-bold text-[#090909]">Global Exposure Page</span>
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
      <Field label="Banner Image" hint="Upload, or paste an existing Cloudinary URL below">
        <div className="w-[240px]">
          <ImageUpload
            value={data?.image}
            onChange={(v) => set('image', v)}
            folder="aims-ibs/global-exposure"
            variant="landscape"
          />
        </div>
        <div className="mt-2 w-[360px]">
          <TextInput
            value={data?.image?.url || ''}
            onChange={(v) => set('image', { ...(data?.image || {}), url: v })}
            placeholder="https://res.cloudinary.com/…"
          />
        </div>
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Heading Line 1">
          <TextInput value={data?.lineOne} onChange={(v) => set('lineOne', v)} />
        </Field>
        <Field label="Heading Line 2 (HTML allowed)">
          <TextInput value={data?.lineTwo} onChange={(v) => set('lineTwo', v)} />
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

/* ── Journey form ────────────────────────────────────────────── */
function JourneyForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });
  return (
    <>
      <Field label="Heading">
        <TextInput value={data?.heading} onChange={(v) => set('heading', v)} />
      </Field>
      <Field label="Body Text">
        <TextArea value={data?.bodyText} onChange={(v) => set('bodyText', v)} rows={5} />
      </Field>
      <Field label="Photo" hint="Upload, or paste an existing Cloudinary URL below">
        <div className="w-[240px]">
          <ImageUpload
            value={data?.image}
            onChange={(v) => set('image', v)}
            folder="aims-ibs/global-exposure"
            variant="landscape"
          />
        </div>
        <div className="mt-2 w-[360px]">
          <TextInput
            value={data?.image?.url || ''}
            onChange={(v) => set('image', { ...(data?.image || {}), url: v })}
            placeholder="https://res.cloudinary.com/…"
          />
        </div>
      </Field>
    </>
  );
}

/* ── Year tab editor (label + image grid) ─────────────────────── */
function YearEditor({ year, onChange }) {
  const set = (k, v) => onChange({ ...year, [k]: v });

  const moveImg = (i, dir) => {
    const arr = [...(year.images || [])];
    const j = i + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    set('images', arr);
  };
  const removeImg = (i) =>
    set(
      'images',
      (year.images || []).filter((_, idx) => idx !== i),
    );
  const addImg = () => set('images', [...(year.images || []), { url: '', publicId: '', alt: '' }]);

  return (
    <div className="space-y-3 rounded-xl border border-[#EBEBEB] bg-[#FAFAFC] p-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Tab Label (e.g. 2022 - 2024)">
          <TextInput value={year?.label} onChange={(v) => set('label', v)} />
        </Field>
        <Field label="Tab id (e.g. 2022-2024)">
          <TextInput value={year?.id} onChange={(v) => set('id', v)} />
        </Field>
      </div>
      <Field
        label={`Images (${(year.images || []).length})`}
        hint="Upload, or paste a static path like images/gallery/credentials-22-24-img-1.webp"
      >
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {(year.images || []).map((img, i) => (
            <div key={i} className="flex flex-col gap-1 rounded-xl border border-[#EBEBEB] bg-white p-2">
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
                    (year.images || []).map((it, idx) => (idx === i ? { ...it, url: v } : it)),
                  )
                }
                placeholder="images/gallery/…"
              />
              <ImageUpload
                value={img}
                onChange={(v) =>
                  set(
                    'images',
                    (year.images || []).map((it, idx) => (idx === i ? { ...it, ...v } : it)),
                  )
                }
                folder="aims-ibs/global-exposure"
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
    </div>
  );
}

/* ── Exchange form (heading + groups of year tabs) ─────────────── */
function ExchangeForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });
  const groups = data?.groups || [];

  const patchGroup = (gi, value) =>
    set(
      'groups',
      groups.map((g, i) => (i === gi ? value : g)),
    );
  const addYear = (gi) => {
    const g = groups[gi];
    patchGroup(gi, { ...g, years: [...(g.years || []), { id: '', label: '', images: [] }] });
  };
  const removeYear = (gi, yi) => {
    const g = groups[gi];
    patchGroup(gi, { ...g, years: (g.years || []).filter((_, idx) => idx !== yi) });
  };

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Section Heading (light)">
          <TextInput value={data?.headingLight} onChange={(v) => set('headingLight', v)} />
        </Field>
        <Field label="Section Heading (bold / italic)">
          <TextInput value={data?.headingBold} onChange={(v) => set('headingBold', v)} />
        </Field>
      </div>
      <Field label="Section Sub-text">
        <TextArea value={data?.subtext} onChange={(v) => set('subtext', v)} rows={2} />
      </Field>

      {groups.map((g, gi) => (
        <div key={g.id || gi} className="space-y-3 rounded-xl border border-[#EBEBEB] bg-white p-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Group Heading (light)">
              <TextInput value={g?.lead} onChange={(v) => patchGroup(gi, { ...g, lead: v })} />
            </Field>
            <Field label="Group Heading (bold)">
              <TextInput value={g?.bold} onChange={(v) => patchGroup(gi, { ...g, bold: v })} />
            </Field>
            <Field label="Default Year id">
              <TextInput
                value={g?.defaultYear}
                onChange={(v) => patchGroup(gi, { ...g, defaultYear: v })}
                placeholder="2022-2024"
              />
            </Field>
          </div>
          {(g.years || []).map((y, yi) => (
            <div key={yi} className="relative">
              <YearEditor
                year={y}
                onChange={(v) =>
                  patchGroup(gi, { ...g, years: (g.years || []).map((it, idx) => (idx === yi ? v : it)) })
                }
              />
              <button
                type="button"
                onClick={() => removeYear(gi, yi)}
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-[11px] font-semibold text-red-600 hover:bg-red-100"
              >
                <Trash2 className="size-3" /> Remove this year
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => addYear(gi)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#43358F] px-3.5 py-2 text-[11px] font-semibold text-white hover:bg-[#392b77]"
          >
            <Plus className="size-3.5" /> Add Year Tab
          </button>
        </div>
      ))}
    </>
  );
}

/* ── Credentials form ─────────────────────────────────────────── */
function CredentialsForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });
  const years = data?.years || [];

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
        <TextArea value={data?.subtext} onChange={(v) => set('subtext', v)} rows={4} />
      </Field>
      <Field label="Default Year id">
        <TextInput value={data?.defaultYear} onChange={(v) => set('defaultYear', v)} placeholder="2022-2024" />
      </Field>

      {years.map((y, yi) => (
        <div key={yi} className="relative">
          <YearEditor
            year={y}
            onChange={(v) =>
              set(
                'years',
                years.map((it, idx) => (idx === yi ? v : it)),
              )
            }
          />
          <button
            type="button"
            onClick={() =>
              set(
                'years',
                years.filter((_, idx) => idx !== yi),
              )
            }
            className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-[11px] font-semibold text-red-600 hover:bg-red-100"
          >
            <Trash2 className="size-3" /> Remove this year
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => set('years', [...years, { id: '', label: '', images: [] }])}
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#43358F] px-3.5 py-2 text-[11px] font-semibold text-white hover:bg-[#392b77]"
      >
        <Plus className="size-3.5" /> Add Year Tab
      </button>
    </>
  );
}

/* ── Associations form ─────────────────────────────────────────── */
function AssociationsForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });
  const items = data?.items || [];

  const patchItem = (idx, value) =>
    set(
      'items',
      items.map((it, i) => (i === idx ? value : it)),
    );
  const moveItem = (i, dir) => {
    const arr = [...items];
    const j = i + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    set('items', arr);
  };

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

      <Field label={`Association Cards (${items.length})`}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((a, i) => (
            <div key={i} className="flex flex-col gap-2 rounded-xl border border-[#EBEBEB] bg-[#FAFAFC] p-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase text-[#999]">#{i + 1}</span>
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => moveItem(i, -1)}
                    aria-label="Move left"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#999] hover:bg-[#43358F]/10 hover:text-[#43358F]"
                  >
                    <ChevronDown className="size-3 rotate-90" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(i, 1)}
                    aria-label="Move right"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#999] hover:bg-[#43358F]/10 hover:text-[#43358F]"
                  >
                    <ChevronDown className="size-3 -rotate-90" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      set(
                        'items',
                        items.filter((_, idx) => idx !== i),
                      )
                    }
                    aria-label="Remove"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#CCC] hover:bg-red-50 hover:text-red-500"
                  >
                    ×
                  </button>
                </div>
              </div>
              <Field label="Country">
                <TextInput value={a?.country} onChange={(v) => patchItem(i, { ...a, country: v })} />
              </Field>
              <Field label="Name">
                <TextInput value={a?.name} onChange={(v) => patchItem(i, { ...a, name: v })} />
              </Field>
              <Field label="Description">
                <TextArea value={a?.desc} onChange={(v) => patchItem(i, { ...a, desc: v })} rows={4} />
              </Field>
              <Field label="Know-more Link">
                <TextInput value={a?.href} onChange={(v) => patchItem(i, { ...a, href: v })} />
              </Field>
              <Field label="Card Image" hint="Upload, or paste a Cloudinary URL">
                <ImageUpload
                  value={a?.image}
                  onChange={(v) => patchItem(i, { ...a, image: v })}
                  folder="aims-ibs/global-exposure"
                  variant="square"
                />
                <div className="mt-2">
                  <TextInput
                    value={a?.image?.url || ''}
                    onChange={(v) => patchItem(i, { ...a, image: { ...(a?.image || {}), url: v } })}
                    placeholder="https://res.cloudinary.com/…"
                  />
                </div>
              </Field>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              set('items', [
                ...items,
                {
                  country: '',
                  name: '',
                  desc: '',
                  href: '/international-associations',
                  image: { url: '', publicId: '', alt: '' },
                },
              ])
            }
            className="flex min-h-48 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#DDD] text-[#CCC] transition hover:border-[#43358F]/40 hover:bg-[#F8F7FF] hover:text-[#43358F]"
          >
            <Plus className="size-5" />
            <span className="text-[10px] font-semibold">Add Association</span>
          </button>
        </div>
      </Field>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════
   Main editor
   ═══════════════════════════════════════════════════════════════ */
export default function GlobalExposureEditor() {
  const { getToken } = useAdminAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [toast, setToast] = useState({ msg: '', type: 'success' });
  const [openSection, setOpenSection] = useState('banner');

  const showToast = useCallback((msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: '', type: 'success' }), 4000);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/admin/pages/global-exposure', {
          headers: { Authorization: `Bearer ${getToken()}` },
        });
        const json = await res.json();
        if (json.success) setData(json.data);
        else showToast('Failed to load page data', 'error');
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
        const res = await fetch('/api/admin/pages/global-exposure', {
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

  /* ── Autosave ────────────────────────────────────────────────
     Every form change — including image uploads — is persisted to the DB
     ~800ms after the last edit/upload, so nothing is ever lost by
     forgetting the per-section Save button (which stays as a manual
     force-save). One debounce timer per section. */
  const autoTimersRef = useRef({});
  const autoPersist = useCallback(
    (section, value) => {
      setData((prev) => ({ ...prev, [section]: value }));
      const timers = autoTimersRef.current;
      if (timers[section]) clearTimeout(timers[section]);
      timers[section] = setTimeout(() => {
        saveSection(section, value).finally(() => {
          delete timers[section];
        });
      }, 800);
    },
    [saveSection],
  );

  useEffect(
    () => () => {
      Object.values(autoTimersRef.current || {}).forEach((t) => clearTimeout(t));
    },
    [],
  );

  const togglePublish = async () => {
    setPublishing(true);
    try {
      const newState = !data.isPublished;
      const res = await fetch('/api/admin/pages/global-exposure', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ section: 'isPublished', data: newState }),
      });
      const json = await res.json();
      if (json.success) {
        setData((prev) => ({ ...prev, isPublished: newState }));
        showToast(newState ? '🚀 Page is live!' : '📦 Page unpublished');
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
        Could not load page data. Check your database connection.
      </div>
    );
  }

  const openToggle = (key) => () =>
    setOpenSection((prev) => {
      if (prev === key) return null;
      requestAnimationFrame(() => {
        document.getElementById(`sec-${key}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return key;
    });

  const SECTIONS = [
    { key: 'banner', icon: '🖼️', title: 'Banner', Form: BannerForm },
    { key: 'journey', icon: '✈️', title: 'Journey', Form: JourneyForm },
    { key: 'exchange', icon: '🌐', title: 'Exchange', Form: ExchangeForm },
    { key: 'credentials', icon: '📜', title: 'Credentials', Form: CredentialsForm },
    { key: 'associations', icon: '🤝', title: 'Associations', Form: AssociationsForm },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-4 pb-20">
      <TopBar isPublished={!!data.isPublished} onPublish={togglePublish} publishing={publishing} />

      {/* Persist reminder — uploads only reach the DB after a section Save */}
      <p className="rounded-xl border border-dashed border-[#D9D2F5] bg-[#F8F7FF] px-4 py-2.5 text-[11px] font-medium text-[#43358F]">
        Tip: after uploading any image, press that section’s <strong>Save</strong> button — previews appear instantly,
        but the database (and the live page) is only updated on Save.
      </p>

      {SECTIONS.map(({ key, icon, title, Form }) => (
        <Section
          key={key}
          id={`sec-${key}`}
          title={title}
          icon={icon}
          sectionKey={key}
          sectionData={data[key] ?? {}}
          onSave={saveSection}
          open={openSection === key}
          onToggle={openToggle(key)}
        >
          <Form data={data[key] ?? {}} onChange={(v) => autoPersist(key, v)} />
        </Section>
      ))}

      <PageSeoSection
        slug="global-exposure"
        pageName="Global Exposure"
        pagePath="/global-exposure"
        open={openSection === '__seo__'}
        onToggle={openToggle('__seo__')}
      />

      <Toast msg={toast.msg} type={toast.type} />
    </div>
  );
}
