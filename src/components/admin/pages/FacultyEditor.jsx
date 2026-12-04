/**
 * FacultyEditor.jsx
 *
 * Section-level saving — same accordion + sticky-header pattern as HomePageEditor.
 * Sections: Banner · Core Faculty · International Faculty
 */

'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { Save, Eye, AlertCircle, CheckCircle2, Loader2, ChevronDown, Plus } from 'lucide-react';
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

/* ── Section accordion wrapper ───────────────────────────────── */
function Section({ id, title, icon, sectionKey, sectionData, onSave, open, onToggle, children }) {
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
      {/* Sticky header */}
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
            className={`ml-auto size-4 shrink-0 text-[#999] transition-transform duration-200 ${
              open ? 'rotate-180' : ''
            }`}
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

/* ── Top publish bar ─────────────────────────────────────────── */
function TopBar({ isPublished, onPublish, publishing }) {
  return (
    <div className="flex h-14 items-center justify-between gap-3 rounded-xl border border-[#EBEBEB] bg-white/95 px-4 shadow-sm backdrop-blur">
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold text-[#090909]">Faculty Page</span>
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

/* ═══════════════════════════════════════════════════════════════
   Section form components
   ═══════════════════════════════════════════════════════════════ */

/* ── Banner ──────────────────────────────────────────────────── */
function BannerForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });
  return (
    <>
      <Field label="Banner Image">
        <ImageUpload value={data?.image} onChange={(v) => set('image', v)} folder="faculty" variant="landscape" />
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Heading Line 1">
          <TextInput value={data?.lineOne} onChange={(v) => set('lineOne', v)} placeholder="Meet Our Esteemed" />
        </Field>
        <Field label="Heading Line 2 (HTML allowed)" hint="Wrap in <b> for bold">
          <TextInput value={data?.lineTwo} onChange={(v) => set('lineTwo', v)} placeholder="<b>Faculty</b>" />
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
          <TextInput value={data?.primaryCtaHref} onChange={(v) => set('primaryCtaHref', v)} placeholder="/apply-now" />
        </Field>
        <Field label="Secondary CTA Label">
          <TextInput value={data?.secondaryCtaLabel} onChange={(v) => set('secondaryCtaLabel', v)} />
        </Field>
        <Field label="Secondary CTA Link">
          <TextInput
            value={data?.secondaryCtaHref}
            onChange={(v) => set('secondaryCtaHref', v)}
            placeholder="/handbook.pdf"
          />
        </Field>
      </div>
    </>
  );
}

/* ── Core Faculty ────────────────────────────────────────────── */
function CoreFacultyForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Heading (light)">
          <TextInput value={data?.headingLight} onChange={(v) => set('headingLight', v)} placeholder="Meet Our" />
        </Field>
        <Field label="Heading (bold / italic)">
          <TextInput value={data?.headingBold} onChange={(v) => set('headingBold', v)} placeholder="Core Faculty" />
        </Field>
      </div>

      <Field label="Faculty Members" hint="Grid of 5 columns on desktop">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {(data?.members || []).map((item, i) => {
            const patch = (p) =>
              onChange({
                ...data,
                members: (data?.members || []).map((it, idx) => (idx === i ? { ...it, ...p } : it)),
              });
            const move = (dir) => {
              const arr = [...(data?.members || [])];
              const j = i + dir;
              if (j < 0 || j >= arr.length) return;
              [arr[i], arr[j]] = [arr[j], arr[i]];
              onChange({ ...data, members: arr });
            };
            const remove = () =>
              onChange({
                ...data,
                members: (data?.members || []).filter((_, idx) => idx !== i),
              });

            return (
              <div key={i} className="flex flex-col gap-2 rounded-xl border border-[#EBEBEB] bg-[#FAFAFC] p-3">
                {/* card header */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase text-[#999]">#{i + 1}</span>
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => move(-1)}
                      aria-label="Move left"
                      className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#999] hover:bg-[#43358F]/10 hover:text-[#43358F]"
                    >
                      <ChevronDown className="size-3 rotate-90" />
                    </button>
                    <button
                      type="button"
                      onClick={() => move(1)}
                      aria-label="Move right"
                      className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#999] hover:bg-[#43358F]/10 hover:text-[#43358F]"
                    >
                      <ChevronDown className="size-3 -rotate-90" />
                    </button>
                    <button
                      type="button"
                      onClick={remove}
                      aria-label="Remove"
                      className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#CCC] hover:bg-red-50 hover:text-red-500"
                    >
                      ×
                    </button>
                  </div>
                </div>

                <Field label="Name">
                  <TextInput value={item.name} onChange={(v) => patch({ name: v })} placeholder="Dr. John Smith" />
                </Field>
                <Field label="Qualification">
                  <TextArea
                    value={item.qualification}
                    onChange={(v) => patch({ qualification: v })}
                    placeholder="MBA, Ph.D (Management)"
                    rows={2}
                  />
                </Field>
                <Field label="Areas of Expertise">
                  <TextArea
                    value={item.areas}
                    onChange={(v) => patch({ areas: v })}
                    placeholder="Marketing, Strategic Management"
                    rows={2}
                  />
                </Field>
                <Field label="Photo">
                  <ImageUpload
                    value={item.image}
                    onChange={(v) => patch({ image: v })}
                    folder="faculty/core"
                    variant="portrait"
                  />
                </Field>
              </div>
            );
          })}

          {/* Add card */}
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                members: [
                  ...(data?.members || []),
                  { name: '', qualification: '', areas: '', image: { url: '', publicId: '', alt: '' } },
                ],
              })
            }
            className="flex min-h-64 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#DDD] text-[#CCC] transition hover:border-[#43358F]/40 hover:bg-[#F8F7FF] hover:text-[#43358F]"
          >
            <Plus className="size-5" />
            <span className="text-[10px] font-semibold">Add Member</span>
          </button>
        </div>
      </Field>
    </>
  );
}

/* ── International Faculty ───────────────────────────────────── */
function InternationalFacultyForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Heading (light)">
          <TextInput value={data?.headingLight} onChange={(v) => set('headingLight', v)} placeholder="Meet Our" />
        </Field>
        <Field label="Heading (bold / italic)">
          <TextInput
            value={data?.headingBold}
            onChange={(v) => set('headingBold', v)}
            placeholder="International Faculty"
          />
        </Field>
      </div>
      <Field label="Introduction Text">
        <TextArea value={data?.introText} onChange={(v) => set('introText', v)} rows={3} />
      </Field>

      <Field label="Faculty Members" hint="Grid of 5 columns on desktop">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {(data?.members || []).map((item, i) => {
            const patch = (p) =>
              onChange({
                ...data,
                members: (data?.members || []).map((it, idx) => (idx === i ? { ...it, ...p } : it)),
              });
            const move = (dir) => {
              const arr = [...(data?.members || [])];
              const j = i + dir;
              if (j < 0 || j >= arr.length) return;
              [arr[i], arr[j]] = [arr[j], arr[i]];
              onChange({ ...data, members: arr });
            };
            const remove = () =>
              onChange({
                ...data,
                members: (data?.members || []).filter((_, idx) => idx !== i),
              });

            return (
              <div key={i} className="flex flex-col gap-2 rounded-xl border border-[#EBEBEB] bg-[#FAFAFC] p-3">
                {/* card header */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase text-[#999]">#{i + 1}</span>
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => move(-1)}
                      aria-label="Move left"
                      className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#999] hover:bg-[#43358F]/10 hover:text-[#43358F]"
                    >
                      <ChevronDown className="size-3 rotate-90" />
                    </button>
                    <button
                      type="button"
                      onClick={() => move(1)}
                      aria-label="Move right"
                      className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#999] hover:bg-[#43358F]/10 hover:text-[#43358F]"
                    >
                      <ChevronDown className="size-3 -rotate-90" />
                    </button>
                    <button
                      type="button"
                      onClick={remove}
                      aria-label="Remove"
                      className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#CCC] hover:bg-red-50 hover:text-red-500"
                    >
                      ×
                    </button>
                  </div>
                </div>

                <Field label="Name">
                  <TextInput value={item.name} onChange={(v) => patch({ name: v })} placeholder="Roy Lai" />
                </Field>
                <Field label="Bio / Description">
                  <TextArea
                    value={item.bio}
                    onChange={(v) => patch({ bio: v })}
                    placeholder="Brief description..."
                    rows={3}
                  />
                </Field>
                <Field label="Photo (round display)">
                  <ImageUpload
                    value={item.image}
                    onChange={(v) => patch({ image: v })}
                    folder="faculty/international"
                    variant="square"
                  />
                </Field>
              </div>
            );
          })}

          {/* Add card */}
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                members: [...(data?.members || []), { name: '', bio: '', image: { url: '', publicId: '', alt: '' } }],
              })
            }
            className="flex min-h-64 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#DDD] text-[#CCC] transition hover:border-[#43358F]/40 hover:bg-[#F8F7FF] hover:text-[#43358F]"
          >
            <Plus className="size-5" />
            <span className="text-[10px] font-semibold">Add Member</span>
          </button>
        </div>
      </Field>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════
   Main editor
   ═══════════════════════════════════════════════════════════════ */
export default function FacultyEditor() {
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

  /* ── Fetch ───────────────────────────────────────────────── */
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/admin/pages/faculty', {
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

  /* ── Section change ─────────────────────────────────────── */
  const updateSection = useCallback((section, value) => {
    setData((prev) => ({ ...prev, [section]: value }));
  }, []);

  /* ── Per-section save ───────────────────────────────────── */
  const saveSection = useCallback(
    async (section, sectionData) => {
      try {
        const res = await fetch('/api/admin/pages/faculty', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${getToken()}`,
          },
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

  /* ── Publish toggle ─────────────────────────────────────── */
  const togglePublish = async () => {
    setPublishing(true);
    try {
      const newState = !data.isPublished;
      const res = await fetch('/api/admin/pages/faculty', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ section: 'isPublished', data: newState }),
      });
      const json = await res.json();
      if (json.success) {
        setData((prev) => ({ ...prev, isPublished: newState }));
        showToast(newState ? '🚀 Page is now live!' : '📦 Page unpublished');
      } else {
        showToast(json.message || 'Failed', 'error');
      }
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

  const SECTIONS = [
    { id: 'banner', key: 'banner', icon: '🖼️', title: 'Banner', Form: BannerForm },
    { id: 'coreFaculty', key: 'coreFaculty', icon: '👨‍🏫', title: 'Core Faculty', Form: CoreFacultyForm },
    {
      id: 'internationalFaculty',
      key: 'internationalFaculty',
      icon: '🌍',
      title: 'International Faculty',
      Form: InternationalFacultyForm,
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-4 pb-20">
      <TopBar isPublished={!!data.isPublished} onPublish={togglePublish} publishing={publishing} />

      {SECTIONS.map(({ id, key, icon, title, Form }) => (
        <Section
          key={key}
          id={id}
          title={title}
          icon={icon}
          sectionKey={key}
          sectionData={data[key] ?? {}}
          onSave={saveSection}
          open={openSection === key}
          onToggle={() =>
            setOpenSection((prev) => {
              if (prev === key) return null;
              requestAnimationFrame(() => {
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              });
              return key;
            })
          }
        >
          <Form data={data[key] ?? {}} onChange={(v) => updateSection(key, v)} />
        </Section>
      ))}

      <PageSeoSection
        slug="faculty"
        pageName="Faculty"
        pagePath="/faculty"
        open={openSection === '__seo__'}
        onToggle={() =>
          setOpenSection((prev) => {
            const next = prev === '__seo__' ? null : '__seo__';
            if (next) {
              requestAnimationFrame(() => {
                document.getElementById('seo-faculty')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              });
            }
            return next;
          })
        }
      />

      <Toast msg={toast.msg} type={toast.type} />
    </div>
  );
}
