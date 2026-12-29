'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { Save, Eye, AlertCircle, CheckCircle2, Loader2, ChevronDown, Plus, Trash2, GripVertical } from 'lucide-react';
import { useAdminAuth } from '../AdminAuthProvider';
import { Field, TextInput, TextArea, ImageUpload } from '../fields';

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

/* ── Section wrapper ─────────────────────────────────────────── */
function Section({ id, title, onSave, sectionKey, sectionData, open, onToggle, children }) {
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

/* ── Top Bar ─────────────────────────────────────────────────── */
function TopBar({ isPublished, onPublish, publishing }) {
  return (
    <div className="flex h-14 items-center justify-between gap-3 rounded-xl border border-[#EBEBEB] bg-white/95 px-4 shadow-sm backdrop-blur">
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold text-[#090909]">Experiential Learning Page</span>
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

/* ── Banner Form ─────────────────────────────────────────────── */
function BannerForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });
  return (
    <>
      <Field label="Banner Image">
        <div className="w-[240px]">
          <ImageUpload
            value={data?.image}
            onChange={(v) => set('image', v)}
            folder="aims-ibs/experiential-learning/banner"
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
      <Field label="Heading Line" hint="Use <b>...</b> for bold text">
        <TextInput
          value={data?.lineOne || ''}
          onChange={(v) => set('lineOne', v)}
          placeholder="e.g. Experiential <b>Learning</b>"
        />
      </Field>
      <Field label="Description">
        <TextArea
          value={data?.description || ''}
          onChange={(v) => set('description', v)}
          rows={3}
          placeholder="Brief description..."
        />
      </Field>
      <div className="grid grid-cols-2 gap-4">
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
      </div>
      <div className="grid grid-cols-2 gap-4">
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

/* ── Tabs Image Form (Industrial Visits & Adventure Trip) ────── */
function TabsImageForm({ data, onChange, folder }) {
  const set = (k, v) => onChange({ ...data, [k]: v });

  const addTab = () => {
    set('tabs', [...(data?.tabs || []), { id: `tab-${Date.now()}`, label: 'New Tab', images: [] }]);
  };

  const updateTab = (idx, field, value) => {
    const tabs = [...(data?.tabs || [])];
    tabs[idx] = { ...tabs[idx], [field]: value };
    set('tabs', tabs);
  };

  const deleteTab = (idx) => {
    const tabs = [...(data?.tabs || [])];
    tabs.splice(idx, 1);
    set('tabs', tabs);
  };

  const addImage = (tabIdx) => {
    const tabs = [...(data?.tabs || [])];
    tabs[tabIdx] = { ...tabs[tabIdx], images: [...(tabs[tabIdx].images || []), { url: '', publicId: '', alt: '' }] };
    set('tabs', tabs);
  };

  const deleteImage = (tabIdx, imgIdx) => {
    const tabs = [...(data?.tabs || [])];
    tabs[tabIdx] = { ...tabs[tabIdx], images: tabs[tabIdx].images.filter((_, i) => i !== imgIdx) };
    set('tabs', tabs);
  };

  const updateImage = (tabIdx, imgIdx, val) => {
    const tabs = [...(data?.tabs || [])];
    const images = [...tabs[tabIdx].images];
    images[imgIdx] = val;
    tabs[tabIdx] = { ...tabs[tabIdx], images };
    set('tabs', tabs);
  };

  return (
    <>
      <Field label="Heading" hint="Use HTML for styling">
        <TextInput value={data?.heading || ''} onChange={(v) => set('heading', v)} placeholder="Section heading..." />
      </Field>
      <Field label="Description">
        <TextArea
          value={data?.description || ''}
          onChange={(v) => set('description', v)}
          rows={3}
          placeholder="Description..."
        />
      </Field>

      <div className="border-t border-gray-200 pt-4">
        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm font-semibold text-gray-900">Tabs</label>
          <button
            type="button"
            onClick={addTab}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#43358F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#392b77]"
          >
            <Plus className="size-3" /> Add Tab
          </button>
        </div>

        {(data?.tabs || []).map((tab, tabIdx) => (
          <div key={tab.id} className="mb-4 rounded-lg border border-gray-200 bg-gray-50 p-4">
            <div className="mb-3 flex items-center gap-3">
              <GripVertical className="size-4 shrink-0 text-gray-400" />
              <div className="flex-1">
                <TextInput value={tab.label} onChange={(v) => updateTab(tabIdx, 'label', v)} placeholder="Tab Label" />
              </div>
              <button
                type="button"
                onClick={() => deleteTab(tabIdx)}
                className="shrink-0 text-red-500 hover:text-red-700"
              >
                <Trash2 className="size-4" />
              </button>
            </div>

            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-semibold text-gray-700">Images ({tab.images?.length || 0})</label>
              <button
                type="button"
                onClick={() => addImage(tabIdx)}
                className="inline-flex items-center gap-1 rounded bg-white px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
              >
                <Plus className="size-3" /> Add Image
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {(tab.images || []).map((img, imgIdx) => (
                <div key={imgIdx} className="relative rounded border border-gray-200 bg-white p-2">
                  <button
                    type="button"
                    onClick={() => deleteImage(tabIdx, imgIdx)}
                    className="absolute -right-2 -top-2 z-1 rounded-full bg-red-500 p-1 text-white shadow hover:bg-red-600"
                  >
                    <Trash2 className="size-3" />
                  </button>
                  <ImageUpload
                    value={img}
                    onChange={(v) => updateImage(tabIdx, imgIdx, v)}
                    folder={`aims-ibs/experiential-learning/${folder}/${tab.id}`}
                    variant="square"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ── Case-o-Mania Form ───────────────────────────────────────── */
function CaseOManiaForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });

  const addImage = () => set('images', [...(data?.images || []), { url: '', publicId: '', alt: '', ratio: 0.92 }]);

  const updateImage = (idx, val) => {
    const images = [...(data?.images || [])];
    images[idx] = val;
    set('images', images);
  };

  const deleteImage = (idx) =>
    set(
      'images',
      (data?.images || []).filter((_, i) => i !== idx),
    );

  return (
    <>
      <Field label="Heading" hint="Use HTML for styling">
        <TextInput
          value={data?.heading || ''}
          onChange={(v) => set('heading', v)}
          placeholder="Case-o-Mania heading..."
        />
      </Field>
      <Field label="Subheading">
        <TextInput value={data?.subheading || ''} onChange={(v) => set('subheading', v)} placeholder="Subheading..." />
      </Field>
      <Field label="Description">
        <TextArea
          value={data?.description || ''}
          onChange={(v) => set('description', v)}
          rows={3}
          placeholder="Description..."
        />
      </Field>

      <div className="border-t border-gray-200 pt-4">
        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm font-semibold text-gray-900">Marquee Images ({data?.images?.length || 0})</label>
          <button
            type="button"
            onClick={addImage}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#43358F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#392b77]"
          >
            <Plus className="size-3" /> Add Image
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {(data?.images || []).map((img, idx) => (
            <div key={idx} className="relative rounded border border-gray-200 bg-white p-2">
              <button
                type="button"
                onClick={() => deleteImage(idx)}
                className="absolute -right-2 -top-2 z-1 rounded-full bg-red-500 p-1 text-white shadow hover:bg-red-600"
              >
                <Trash2 className="size-3" />
              </button>
              <ImageUpload
                value={img}
                onChange={(v) => updateImage(idx, { ...img, ...v })}
                folder="aims-ibs/experiential-learning/case-o-mania"
                variant="landscape"
              />
              <div className="mt-2">
                <label className="mb-1 block text-[10px] text-gray-500">Aspect Ratio (w/h)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.5"
                  max="2"
                  value={img.ratio || 0.92}
                  onChange={(e) => updateImage(idx, { ...img, ratio: parseFloat(e.target.value) })}
                  className="w-full rounded border border-gray-300 px-2 py-1 text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ── Live Presentations Form ─────────────────────────────────── */
function LivePresentationsForm({ data, onChange }) {
  const set = (k, v) => onChange({ ...data, [k]: v });

  const addImage = (row) => set(row, [...(data?.[row] || []), { url: '', publicId: '', alt: '' }]);

  const updateImage = (row, idx, val) => {
    const images = [...(data?.[row] || [])];
    images[idx] = val;
    set(row, images);
  };

  const deleteImage = (row, idx) =>
    set(
      row,
      (data?.[row] || []).filter((_, i) => i !== idx),
    );

  return (
    <>
      <Field label="Heading" hint="Use HTML for styling">
        <TextInput
          value={data?.heading || ''}
          onChange={(v) => set('heading', v)}
          placeholder="Live Presentations heading..."
        />
      </Field>
      <Field label="Description" hint="Use HTML for inline styling">
        <TextArea
          value={data?.description || ''}
          onChange={(v) => set('description', v)}
          rows={3}
          placeholder="Description..."
        />
      </Field>

      {['rowOne', 'rowTwo'].map((row, rowIdx) => (
        <div key={row} className="border-t border-gray-200 pt-4">
          <div className="mb-3 flex items-center justify-between">
            <label className="text-sm font-semibold text-gray-900">
              Row {rowIdx + 1} ({data?.[row]?.length || 0} images)
            </label>
            <button
              type="button"
              onClick={() => addImage(row)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#43358F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#392b77]"
            >
              <Plus className="size-3" /> Add Image
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
            {(data?.[row] || []).map((img, idx) => (
              <div key={idx} className="relative rounded border border-gray-200 bg-white p-2">
                <button
                  type="button"
                  onClick={() => deleteImage(row, idx)}
                  className="absolute -right-2 -top-2 z-1 rounded-full bg-red-500 p-1 text-white shadow hover:bg-red-600"
                >
                  <Trash2 className="size-3" />
                </button>
                <ImageUpload
                  value={img}
                  onChange={(v) => updateImage(row, idx, { ...img, ...v })}
                  folder={`aims-ibs/experiential-learning/live-presentations/${row}`}
                  variant="square"
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

/* ── Main Editor ─────────────────────────────────────────────── */
export default function ExperientialLearningEditor() {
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
        const res = await fetch('/api/admin/pages/experiential-learning', {
          headers: { Authorization: `Bearer ${getToken()}` },
        });
        const json = await res.json();
        if (json.success) setData(json.data);
        else showToast('Failed to load data', 'error');
      } catch {
        showToast('Could not connect to server', 'error');
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saveSection = useCallback(
    async (section, sectionData) => {
      try {
        const res = await fetch('/api/admin/pages/experiential-learning', {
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

  const openToggle = (key) => () => setOpenSection((prev) => (prev === key ? null : key));

  const togglePublish = async () => {
    setPublishing(true);
    const newState = !data.isPublished;
    const res = await fetch('/api/admin/pages/experiential-learning', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
      body: JSON.stringify({ section: 'isPublished', data: newState }),
    });
    const json = await res.json();
    if (json.success) {
      setData((prev) => ({ ...prev, isPublished: newState }));
      showToast(newState ? '🚀 Page is live!' : '📦 Page unpublished');
    } else {
      showToast(json.message || 'Failed to update', 'error');
    }
    setPublishing(false);
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="size-8 animate-spin text-[#43358F]" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-red-600">Failed to load. Please refresh.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-4 pb-20">
      <Toast msg={toast.msg} type={toast.type} />

      <TopBar isPublished={data.isPublished} onPublish={togglePublish} publishing={publishing} />

      <Section
        id="banner"
        title="Hero Banner"
        sectionKey="banner"
        sectionData={data.banner || {}}
        open={openSection === 'banner'}
        onToggle={openToggle('banner')}
        onSave={saveSection}
      >
        <BannerForm data={data.banner || {}} onChange={(v) => setData((d) => ({ ...d, banner: v }))} />
      </Section>

      <Section
        id="industrial-visits"
        title="Industrial Visits"
        sectionKey="industrialVisits"
        sectionData={data.industrialVisits || {}}
        open={openSection === 'industrialVisits'}
        onToggle={openToggle('industrialVisits')}
        onSave={saveSection}
      >
        <TabsImageForm
          data={data.industrialVisits || {}}
          onChange={(v) => setData((d) => ({ ...d, industrialVisits: v }))}
          folder="industrial-visits"
        />
      </Section>

      <Section
        id="case-o-mania"
        title="Case-o-Mania"
        sectionKey="caseOMania"
        sectionData={data.caseOMania || {}}
        open={openSection === 'caseOMania'}
        onToggle={openToggle('caseOMania')}
        onSave={saveSection}
      >
        <CaseOManiaForm data={data.caseOMania || {}} onChange={(v) => setData((d) => ({ ...d, caseOMania: v }))} />
      </Section>

      <Section
        id="live-presentations"
        title="Live Presentations"
        sectionKey="livePresentations"
        sectionData={data.livePresentations || {}}
        open={openSection === 'livePresentations'}
        onToggle={openToggle('livePresentations')}
        onSave={saveSection}
      >
        <LivePresentationsForm
          data={data.livePresentations || {}}
          onChange={(v) => setData((d) => ({ ...d, livePresentations: v }))}
        />
      </Section>

      <Section
        id="adventure-trip"
        title="Adventure Learning Trip"
        sectionKey="adventureTrip"
        sectionData={data.adventureTrip || {}}
        open={openSection === 'adventureTrip'}
        onToggle={openToggle('adventureTrip')}
        onSave={saveSection}
      >
        <TabsImageForm
          data={data.adventureTrip || {}}
          onChange={(v) => setData((d) => ({ ...d, adventureTrip: v }))}
          folder="adventure-trip"
        />
      </Section>
    </div>
  );
}
