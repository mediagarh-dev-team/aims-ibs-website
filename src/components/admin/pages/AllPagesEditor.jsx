'use client';

/**
 * AllPagesEditor.jsx
 *
 * Listing page for every CMS-managed page (except Home, which is separate).
 * Search → click → edit. Status shows which pages are already dynamic
 * and which still need their editor built.
 */

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ChevronRight, Layers, CheckCircle2, Clock } from 'lucide-react';
import { PAGE_REGISTRY } from './PageRegistry';

export default function AllPagesEditor() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all'); // all | live | pending

  const pages = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PAGE_REGISTRY.filter((p) => {
      if (filter !== 'all' && p.status !== filter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q)
      );
    });
  }, [query, filter]);

  const counts = useMemo(
    () => ({
      live: PAGE_REGISTRY.filter((p) => p.status === 'live').length,
      pending: PAGE_REGISTRY.filter((p) => p.status === 'pending').length,
    }),
    []
  );

  return (
    <div className="mx-auto max-w-5xl pb-20">
      {/* Header */}
      <div className="sticky top-16 z-20 -mx-1 mb-4 flex h-14 items-center justify-between gap-3 rounded-xl border border-[#EBEBEB] bg-white/95 px-4 shadow-sm backdrop-blur">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-[#43358F]/8 text-[#43358F]">
            <Layers className="size-4" />
          </span>
          <span className="text-sm font-bold text-[#090909]">All Pages</span>
          <span className="rounded-full bg-[#EEE] px-2 py-0.5 text-[10px] font-bold text-[#999]">
            {PAGE_REGISTRY.length} total
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {[
            { id: 'all', label: 'All' },
            { id: 'live', label: `Editable (${counts.live})` },
            { id: 'pending', label: `Pending (${counts.pending})` },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={[
                'rounded-lg px-3 py-1.5 text-[11px] font-semibold transition',
                filter === f.id
                  ? 'bg-[#43358F] text-white'
                  : 'bg-[#F5F5F5] text-[#666] hover:bg-[#EAEAFF] hover:text-[#43358F]',
              ].join(' ')}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#BBB]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search pages…"
          className="w-full rounded-xl border border-[#EBEBEB] bg-white py-2.5 pl-10 pr-4 text-sm text-[#090909] shadow-sm outline-none transition placeholder:text-[#BBB] focus:border-[#43358F]/40 focus:ring-2 focus:ring-[#43358F]/10"
        />
      </div>

      {/* Page list */}
      <div className="space-y-2">
        {pages.map((p) => {
          const editable = !!p.href;
          const inner = (
            <div
              className={[
                'group flex items-center gap-3 rounded-xl border bg-white px-4 py-3 shadow-sm transition',
                editable
                  ? 'border-[#EBEBEB] hover:border-[#43358F]/30 hover:bg-[#F8F7FF]'
                  : 'border-[#EBEBEB]/60 opacity-80',
              ].join(' ')}
            >
              {/* status icon */}
              <span
                className={[
                  'grid size-9 shrink-0 place-items-center rounded-lg',
                  p.status === 'live'
                    ? 'bg-green-50 text-green-600'
                    : 'bg-amber-50 text-amber-500',
                ].join(' ')}
              >
                {p.status === 'live' ? <CheckCircle2 className="size-4" /> : <Clock className="size-4" />}
              </span>

              {/* text */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-semibold text-[#090909]">{p.title}</p>
                  <span className="shrink-0 rounded-full bg-[#F5F5F5] px-2 py-0.5 text-[9px] font-medium text-[#999]">
                    /{p.slug}
                  </span>
                </div>
                <p className="truncate text-xs text-[#999]">{p.description}</p>
              </div>

              {/* action */}
              {editable ? (
                <span className="flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#43358F]">
                  Edit
                  <ChevronRight className="size-3.5 transition group-hover:translate-x-0.5" />
                </span>
              ) : (
                <span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-[9px] font-bold uppercase text-amber-600">
                  Not editable
                </span>
              )}
            </div>
          );

          return editable ? (
            <Link key={p.slug} href={p.href} className="block">
              {inner}
            </Link>
          ) : (
            <div key={p.slug} className="cursor-not-allowed select-none" title="Editor not built yet">
              {inner}
            </div>
          );
        })}

        {pages.length === 0 && (
          <div className="rounded-xl border border-dashed border-[#DDD] bg-white p-8 text-center text-sm text-[#999]">
            No pages match “{query}”.
          </div>
        )}
      </div>
    </div>
  );
}
