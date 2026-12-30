/**
 * IndustryExpertsEditor.jsx
 *
 * CMS editor for the "Mentoring by Industry Experts" page.
 * Sections: Banner · Key Objectives · Mentor Panel · Mentoring Sessions
 *
 * Pattern: accordion sections, each with its own Save button.
 * Matches the style of FacultyEditor / ExperientialLearningEditor.
 */

'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { Save, Eye, AlertCircle, CheckCircle2, Loader2, ChevronDown, Plus, Trash2 } from 'lucide-react';
import { useAdminAuth } from '../AdminAuthProvider';
import { Field, TextInput, TextArea, ImageUpload, PdfUpload } from '../fields';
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

/* ── Section accordion ───────────────────────────────────────── */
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

/* ── Top publish bar ─────────────────────────────────────────── */
function TopBar({ isPublished, onPublish, publishing }) {
  return (
    <div className="flex h-14 items-center justify-between gap-3 rounded-xl border border-[#EBEBEB] bg-white/95 px-4 shadow-sm backdrop-blur">
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold text-[#090909]">Mentoring by Industry Experts</span>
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
   Section forms
   ═══════════════════════════════════════════════════════════════ */

/* ── Banner ──────────────────────────────────────────────────── */
function BannerForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });
  return (
    <>
      <Field label="Banner Image">
        <div className="w-[300px]">
          <ImageUpload
            value={data?.image}
            onChange={(v) => set('image', v)}
            folder="aims-ibs/industry-experts/banner"
            variant="landscape"
          />
        </div>
      </Field>
      <Field label="Image Position">
        <select
          value={data?.position || 'left'}
          onChange={(e) => set('position', e.target.value)}
          className="w-full rounded-lg border border-[#E5E5E5] px-3 py-2 text-sm"
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Heading Line 1">
          <TextInput
            value={data?.lineOne || ''}
            onChange={(v) => set('lineOne', v)}
            placeholder="Learn, Connect, and Grow"
          />
        </Field>
        <Field label="Heading Line 2 (HTML allowed)" hint="Use <b>…</b> for bold">
          <TextInput
            value={data?.lineTwo || ''}
            onChange={(v) => set('lineTwo', v)}
            placeholder="with <b>Industry Experts</b>"
          />
        </Field>
      </div>
      <Field label="Description">
        <TextArea
          value={data?.description || ''}
          onChange={(v) => set('description', v)}
          rows={3}
          placeholder="Short description..."
        />
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Primary CTA Label">
          <TextInput
            value={data?.primaryCtaLabel || ''}
            onChange={(v) => set('primaryCtaLabel', v)}
            placeholder="Join Today"
          />
        </Field>
        <Field label="Primary CTA URL">
          <TextInput
            value={data?.primaryCtaHref || ''}
            onChange={(v) => set('primaryCtaHref', v)}
            placeholder="/apply-now"
          />
        </Field>
        <Field label="Secondary CTA Label">
          <TextInput
            value={data?.secondaryCtaLabel || ''}
            onChange={(v) => set('secondaryCtaLabel', v)}
            placeholder="Download Handbook"
          />
        </Field>
        <Field label="Secondary CTA URL">
          <TextInput
            value={data?.secondaryCtaHref || ''}
            onChange={(v) => set('secondaryCtaHref', v)}
            placeholder="/handbook.pdf"
          />
        </Field>
      </div>
    </>
  );
}

/* ── Key Objectives ──────────────────────────────────────────── */
function KeyObjectivesForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });

  const addItem = () =>
    set('items', [
      ...(data?.items || []),
      { no: String((data?.items?.length || 0) + 1).padStart(2, '0'), title: '', desc: '' },
    ]);

  const updateItem = (idx, patch) =>
    set(
      'items',
      (data?.items || []).map((it, i) => (i === idx ? { ...it, ...patch } : it)),
    );

  const removeItem = (idx) =>
    set(
      'items',
      (data?.items || []).filter((_, i) => i !== idx),
    );

  const moveItem = (idx, dir) => {
    const arr = [...(data?.items || [])];
    const j = idx + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[idx], arr[j]] = [arr[j], arr[idx]];
    set('items', arr);
  };

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Heading (light part)">
          <TextInput
            value={data?.headingLight || ''}
            onChange={(v) => set('headingLight', v)}
            placeholder="Key Objectives &"
          />
        </Field>
        <Field label="Heading (bold italic part)">
          <TextInput
            value={data?.headingBold || ''}
            onChange={(v) => set('headingBold', v)}
            placeholder="Student Takeaways"
          />
        </Field>
      </div>

      <div className="border-t border-gray-200 pt-4">
        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm font-semibold text-gray-900">Objective Cards ({data?.items?.length || 0})</label>
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#43358F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#392b77]"
          >
            <Plus className="size-3" /> Add Card
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {(data?.items || []).map((item, i) => (
            <div key={i} className="flex flex-col gap-2 rounded-xl border border-[#EBEBEB] bg-[#FAFAFC] p-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase text-[#999]">Card #{i + 1}</span>
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => moveItem(i, -1)}
                    aria-label="Move up"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#999] hover:bg-[#43358F]/10 hover:text-[#43358F]"
                  >
                    <ChevronDown className="size-3 rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(i, 1)}
                    aria-label="Move down"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#999] hover:bg-[#43358F]/10 hover:text-[#43358F]"
                  >
                    <ChevronDown className="size-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(i)}
                    aria-label="Remove"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#CCC] hover:bg-red-50 hover:text-red-500"
                  >
                    ×
                  </button>
                </div>
              </div>
              <Field label="Number (displayed top-right)">
                <TextInput value={item.no || ''} onChange={(v) => updateItem(i, { no: v })} placeholder="01" />
              </Field>
              <Field label="Title">
                <TextInput
                  value={item.title || ''}
                  onChange={(v) => updateItem(i, { title: v })}
                  placeholder="Bridge Academia and Industry"
                />
              </Field>
              <Field label="Description">
                <TextArea
                  value={item.desc || ''}
                  onChange={(v) => updateItem(i, { desc: v })}
                  rows={2}
                  placeholder="Short description..."
                />
              </Field>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ── Mentor Panel ────────────────────────────────────────────── */
function MentorPanelForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });

  const addMentor = () =>
    set('mentors', [
      ...(data?.mentors || []),
      { name: '', role: '', area: '', linkedin: '#', image: { url: '', publicId: '', alt: '' } },
    ]);

  const updateMentor = (idx, patch) =>
    set(
      'mentors',
      (data?.mentors || []).map((m, i) => (i === idx ? { ...m, ...patch } : m)),
    );

  const removeMentor = (idx) =>
    set(
      'mentors',
      (data?.mentors || []).filter((_, i) => i !== idx),
    );

  const moveMentor = (idx, dir) => {
    const arr = [...(data?.mentors || [])];
    const j = idx + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[idx], arr[j]] = [arr[j], arr[idx]];
    set('mentors', arr);
  };

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Heading (light part)">
          <TextInput
            value={data?.headingLight || ''}
            onChange={(v) => set('headingLight', v)}
            placeholder="Our Distinguished"
          />
        </Field>
        <Field label="Heading (bold italic part)">
          <TextInput
            value={data?.headingBold || ''}
            onChange={(v) => set('headingBold', v)}
            placeholder="Industry Mentor Panel"
          />
        </Field>
      </div>

      <div className="border-t border-gray-200 pt-4">
        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm font-semibold text-gray-900">Mentor Cards ({data?.mentors?.length || 0})</label>
          <button
            type="button"
            onClick={addMentor}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#43358F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#392b77]"
          >
            <Plus className="size-3" /> Add Mentor
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(data?.mentors || []).map((mentor, i) => (
            <div key={i} className="flex flex-col gap-2 rounded-xl border border-[#EBEBEB] bg-[#FAFAFC] p-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase text-[#999]">#{i + 1}</span>
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => moveMentor(i, -1)}
                    aria-label="Move left"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#999] hover:bg-[#43358F]/10 hover:text-[#43358F]"
                  >
                    <ChevronDown className="size-3 rotate-90" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveMentor(i, 1)}
                    aria-label="Move right"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#999] hover:bg-[#43358F]/10 hover:text-[#43358F]"
                  >
                    <ChevronDown className="size-3 -rotate-90" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeMentor(i)}
                    aria-label="Remove"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#CCC] hover:bg-red-50 hover:text-red-500"
                  >
                    ×
                  </button>
                </div>
              </div>
              <Field label="Name">
                <TextInput
                  value={mentor.name || ''}
                  onChange={(v) => updateMentor(i, { name: v })}
                  placeholder="Mr. Full Name"
                />
              </Field>
              <Field label="Role / Designation">
                <TextInput
                  value={mentor.role || ''}
                  onChange={(v) => updateMentor(i, { role: v })}
                  placeholder="Director, Company Name"
                />
              </Field>
              <Field label="Specialization Area">
                <TextInput
                  value={mentor.area || ''}
                  onChange={(v) => updateMentor(i, { area: v })}
                  placeholder="Finance, Marketing…"
                />
              </Field>
              <Field label="LinkedIn URL">
                <TextInput
                  value={mentor.linkedin || ''}
                  onChange={(v) => updateMentor(i, { linkedin: v })}
                  placeholder="https://linkedin.com/in/…"
                />
              </Field>
              <Field label="Photo">
                <ImageUpload
                  value={mentor.image}
                  onChange={(v) => updateMentor(i, { image: v })}
                  folder="aims-ibs/industry-experts/mentors"
                  variant="portrait"
                />
              </Field>
            </div>
          ))}

          {/* Add mentor placeholder */}
          <button
            type="button"
            onClick={addMentor}
            className="flex min-h-48 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#DDD] text-[#CCC] transition hover:border-[#43358F]/40 hover:bg-[#F8F7FF] hover:text-[#43358F]"
          >
            <Plus className="size-5" />
            <span className="text-[10px] font-semibold">Add Mentor</span>
          </button>
        </div>
      </div>
    </>
  );
}

/* ── Mentoring Sessions ──────────────────────────────────────── */
function MentoringSessionsForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });

  const addSession = () =>
    set('sessions', [
      ...(data?.sessions || []),
      { title: '', tag: '', report: '', image: { url: '', publicId: '', alt: '' } },
    ]);

  const updateSession = (idx, patch) =>
    set(
      'sessions',
      (data?.sessions || []).map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    );

  const removeSession = (idx) =>
    set(
      'sessions',
      (data?.sessions || []).filter((_, i) => i !== idx),
    );

  const moveSession = (idx, dir) => {
    const arr = [...(data?.sessions || [])];
    const j = idx + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[idx], arr[j]] = [arr[j], arr[idx]];
    set('sessions', arr);
  };

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Heading (light part)">
          <TextInput
            value={data?.headingLight || ''}
            onChange={(v) => set('headingLight', v)}
            placeholder="Industry Mentoring"
          />
        </Field>
        <Field label="Heading (bold italic part)">
          <TextInput value={data?.headingBold || ''} onChange={(v) => set('headingBold', v)} placeholder="Sessions" />
        </Field>
      </div>
      <Field label="Session Label (displayed below heading in orange)">
        <TextInput
          value={data?.sessionLabel || ''}
          onChange={(v) => set('sessionLabel', v)}
          placeholder="Session 1 | 8th August, 2026"
        />
      </Field>

      <div className="border-t border-gray-200 pt-4">
        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm font-semibold text-gray-900">Session Cards ({data?.sessions?.length || 0})</label>
          <button
            type="button"
            onClick={addSession}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#43358F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#392b77]"
          >
            <Plus className="size-3" /> Add Session
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {(data?.sessions || []).map((session, i) => (
            <div key={i} className="flex flex-col gap-2 rounded-xl border border-[#EBEBEB] bg-[#FAFAFC] p-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase text-[#999]">Session #{i + 1}</span>
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => moveSession(i, -1)}
                    aria-label="Move up"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#999] hover:bg-[#43358F]/10 hover:text-[#43358F]"
                  >
                    <ChevronDown className="size-3 rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSession(i, 1)}
                    aria-label="Move down"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#999] hover:bg-[#43358F]/10 hover:text-[#43358F]"
                  >
                    <ChevronDown className="size-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSession(i)}
                    aria-label="Remove"
                    className="grid size-5 place-items-center rounded bg-[#F5F5F5] text-[#CCC] hover:bg-red-50 hover:text-red-500"
                  >
                    ×
                  </button>
                </div>
              </div>
              <Field label="Session Title">
                <TextInput
                  value={session.title || ''}
                  onChange={(v) => updateSession(i, { title: v })}
                  placeholder="Industrial Mentoring Session – Mr. ..."
                />
              </Field>
              <Field label="Specialization Tag">
                <TextInput
                  value={session.tag || ''}
                  onChange={(v) => updateSession(i, { tag: v })}
                  placeholder="Finance, Business Analytics & Healthcare"
                />
              </Field>
              <Field label="Report PDF" hint="Upload a PDF — leave empty to hide the Download button">
                <PdfUpload
                  value={session.report || ''}
                  onChange={(v) => updateSession(i, { report: typeof v === 'object' ? v.url : v })}
                />
              </Field>
              <Field label="Session Image">
                <ImageUpload
                  value={session.image}
                  onChange={(v) => updateSession(i, { image: v })}
                  folder="aims-ibs/industry-experts/sessions"
                  variant="landscape"
                />
              </Field>
            </div>
          ))}

          {/* Add session placeholder */}
          <button
            type="button"
            onClick={addSession}
            className="flex min-h-48 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#DDD] text-[#CCC] transition hover:border-[#43358F]/40 hover:bg-[#F8F7FF] hover:text-[#43358F]"
          >
            <Plus className="size-5" />
            <span className="text-[10px] font-semibold">Add Session</span>
          </button>
        </div>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════
   Main editor
   ═══════════════════════════════════════════════════════════════ */
export default function IndustryExpertsEditor() {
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
        const res = await fetch('/api/admin/pages/industry-experts', {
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

  /* ── Per-section save ───────────────────────────────────── */
  const saveSection = useCallback(
    async (section, sectionData) => {
      try {
        const res = await fetch('/api/admin/pages/industry-experts', {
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
      const res = await fetch('/api/admin/pages/industry-experts', {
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

  const toggleSection = (key, id) =>
    setOpenSection((prev) => {
      const next = prev === key ? null : key;
      if (next) {
        requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
      return next;
    });

  /* ── States ─────────────────────────────────────────────── */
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
    { id: 'banner', key: 'banner', icon: '🖼️', title: 'Hero Banner', Form: BannerForm },
    { id: 'keyObjectives', key: 'keyObjectives', icon: '🎯', title: 'Key Objectives', Form: KeyObjectivesForm },
    { id: 'mentorPanel', key: 'mentorPanel', icon: '👥', title: 'Mentor Panel', Form: MentorPanelForm },
    {
      id: 'mentoringSessions',
      key: 'mentoringSessions',
      icon: '📋',
      title: 'Mentoring Sessions',
      Form: MentoringSessionsForm,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-4 pb-20">
      <Toast msg={toast.msg} type={toast.type} />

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
          onToggle={() => toggleSection(key, id)}
        >
          <Form data={data[key] ?? {}} onChange={(v) => setData((d) => ({ ...d, [key]: v }))} />
        </Section>
      ))}

      <PageSeoSection
        slug="industry-experts"
        pageName="Mentoring by Industry Experts"
        pagePath="/mentoring-by-industry-experts"
        open={openSection === '__seo__'}
        onToggle={() => toggleSection('__seo__', 'seo-industry-experts')}
      />
    </div>
  );
}
