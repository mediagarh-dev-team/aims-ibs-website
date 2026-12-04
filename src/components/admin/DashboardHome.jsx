'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAdminAuth } from './AdminAuthProvider';

/* ── Quick-link card ────────────────────────────────────────────── */
function PageCard({ label, href, description, updatedAt, icon }) {
  const formatted = updatedAt
    ? new Date(updatedAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null;

  return (
    <Link
      href={href}
      className="group flex flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:ring-[#43358F]/30 hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#43358F]/8 text-[#43358F] transition group-hover:bg-[#43358F] group-hover:text-white">
          {icon}
        </div>
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#CCCCCC] transition group-hover:text-[#43358F]"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>
      <div>
        <p className="font-semibold text-[#090909]">{label}</p>
        <p className="mt-0.5 text-xs text-[#999]">{description}</p>
      </div>
      {formatted && <p className="mt-auto text-[11px] text-[#BBBBBB]">Last updated: {formatted}</p>}
    </Link>
  );
}

/* ── Skeleton card ──────────────────────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
      <div className="mb-4 h-11 w-11 animate-pulse rounded-xl bg-[#F0F0F0]" />
      <div className="h-4 w-2/3 animate-pulse rounded bg-[#F0F0F0]" />
      <div className="mt-2 h-3 w-full animate-pulse rounded bg-[#F0F0F0]" />
      <div className="mt-4 h-3 w-1/3 animate-pulse rounded bg-[#F0F0F0]" />
    </div>
  );
}

/* ── Page entries ───────────────────────────────────────────────── */
const PAGES = [
  {
    label: 'Home Page',
    href: '/admin/pages/home',
    description: 'Hero banner, stats, sections and announcements.',
    key: 'home',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    label: 'Faculty Page',
    href: '/admin/pages/faculty',
    description: 'Core and international faculty members.',
    key: 'faculty',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: 'AIMS IBS Family',
    href: '/admin/pages/aims-ibs-family',
    description: 'Alumni and family member profiles.',
    key: 'family',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    label: 'All Pages',
    href: '/admin/pages',
    description: 'Browse and manage every page on the website.',
    key: null,
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
  },
];

/* ── Main component ─────────────────────────────────────────────── */
export default function DashboardHome() {
  const { getToken } = useAdminAuth();
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    const token = getToken();
    fetch('/api/admin/dashboard', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((res) => {
        if (res.success) setLastUpdated(res.data.lastUpdated);
      })
      .catch(() => {});
  }, [getToken]);

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[#43358F] px-6 py-8 md:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/5"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 right-20 h-32 w-32 rounded-full bg-[#F04B1D]/20"
        />

        <p className="text-sm font-medium text-white/60">Welcome back 👋</p>
        <h2 className="mt-1 text-2xl font-bold text-white md:text-3xl">AIMS IBS Admin</h2>
        <p className="mt-2 max-w-md text-sm text-white/50">
          Update website content, manage page sections, and upload images from here.
        </p>
      </div>

      {/* Page quick-links */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-[#090909]">Manage Pages</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {lastUpdated === null
            ? PAGES.map((p) => <SkeletonCard key={p.href} />)
            : PAGES.map((p) => (
                <PageCard
                  key={p.href}
                  label={p.label}
                  href={p.href}
                  description={p.description}
                  updatedAt={p.key ? lastUpdated[p.key] : null}
                  icon={p.icon}
                />
              ))}
        </div>
      </div>
    </div>
  );
}
