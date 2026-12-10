'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';

/* ---------- Image resolver ---------- */
function resolveImg(url) {
  if (!url) return null;
  if (url.startsWith('http')) return url;
  return `/${url.replace(/^\//, '')}`;
}

/* ---------- Animations ---------- */
const ease = 'easeOut';
const headStagger = stagger(0.12);
const chipsStagger = stagger(0.06);
const cardViewport = { once: true, amount: 0.2 };

const chipIn = {
  hidden: { opacity: 0, y: 12, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease } },
};

export default function AllBlogs({ blogs = [], categories = [], total = 0 }) {
  const [selected, setSelected] = useState([]); // multi-select category slugs
  const [displayedBlogs, setDisplayedBlogs] = useState(blogs);
  const [displayedTotal, setDisplayedTotal] = useState(total);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const toggle = (cat) => {
    const next = selected.includes(cat.slug) ? selected.filter((s) => s !== cat.slug) : [...selected, cat.slug];
    setSelected(next);
    // Re-fetch from page 1 with new filter
    fetchFiltered(next, 1, true);
  };

  const clearAll = () => {
    setSelected([]);
    fetchFiltered([], 1, true);
  };

  async function fetchFiltered(slugs, targetPage, replace) {
    setLoading(true);
    try {
      const catParam = slugs.length === 1 ? `&category=${slugs[0]}` : '';
      const res = await fetch(`/api/blogs?page=${targetPage}&limit=12${catParam}`);
      if (!res.ok) throw new Error('fetch failed');
      const json = await res.json();
      const incoming = json?.data?.blogs ?? [];
      const incomingTotal = json?.data?.total ?? 0;
      setDisplayedBlogs(replace ? incoming : (prev) => [...prev, ...incoming]);
      setDisplayedTotal(incomingTotal);
      setPage(targetPage);
    } catch {
      // silently ignore
    } finally {
      setLoading(false);
    }
  }

  async function loadMore() {
    const nextPage = page + 1;
    const catParam = selected.length === 1 ? `&category=${selected[0]}` : '';
    setLoading(true);
    try {
      const res = await fetch(`/api/blogs?page=${nextPage}&limit=12${catParam}`);
      if (!res.ok) throw new Error('fetch failed');
      const json = await res.json();
      const incoming = json?.data?.blogs ?? [];
      const incomingTotal = json?.data?.total ?? 0;
      setDisplayedBlogs((prev) => [...prev, ...incoming]);
      setDisplayedTotal(incomingTotal);
      setPage(nextPage);
    } catch {
      // silently ignore
    } finally {
      setLoading(false);
    }
  }

  const hasMore = displayedBlogs.length < displayedTotal;

  return (
    <section id="all-blogs" className="relative scroll-mt-24 overflow-hidden bg-white py-12 lg:pb-[70px] lg:pt-[80px]">
      {/* Bottom-left pink square */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease }}
        className="absolute bottom-0 left-0 size-7 origin-bottom-left bg-[#F0668F] lg:size-[38px]"
      />

      <div className="custom-container">
        <motion.div
          variants={headStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-5xl lg:leading-tight">
            <span className="font-light">All </span>
            <span className="font-semibold italic">Blogs</span>
          </motion.h2>

          {/* Multi-select category chips */}
          {categories.length > 0 && (
            <motion.div variants={chipsStagger} className="mt-5 flex flex-wrap gap-2.5 lg:mt-[50px] lg:gap-3">
              {categories.map((cat) => {
                const on = selected.includes(cat.slug);
                return (
                  <motion.button
                    key={cat._id || cat.slug}
                    variants={chipIn}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(cat)}
                    className={`inline-flex h-9 items-center border px-3.5 text-xs font-semibold transition-colors duration-300 lg:h-[34px] lg:px-4 lg:text-sm ${
                      on
                        ? 'border-[#F2C300] bg-[#F2C300] text-black'
                        : 'border-black/30 bg-white text-black/60 hover:border-black hover:text-black'
                    }`}
                  >
                    {cat.name}
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.span
                          key="x"
                          initial={{ width: 0, opacity: 0 }}
                          animate={{ width: 'auto', opacity: 1 }}
                          exit={{ width: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="flex overflow-hidden"
                        >
                          <X className="ml-2 size-4 shrink-0 lg:size-[18px]" strokeWidth={2.5} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </motion.div>
          )}
        </motion.div>

        {/* Blog cards */}
        {displayedBlogs.length === 0 ? (
          <div className="mt-12 text-center">
            <p className="text-sm text-black/60 lg:text-base">No blogs found for the selected categories.</p>
            {selected.length > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="mt-4 text-sm font-medium text-[#43358F] underline underline-offset-4 hover:text-brand-orange"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <ul className="relative mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-y-[67px]">
            <AnimatePresence mode="popLayout">
              {displayedBlogs.map((b, i) => {
                const img = resolveImg(b.coverImage?.url);
                const dateStr = b.publishedAt
                  ? new Date(b.publishedAt).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })
                  : '';
                const categoryLabel = b.categories?.map((c) => c.name).join(', ') || '';
                const logoSrc = resolveImg('images/logo.svg');

                return (
                  <motion.li
                    key={b._id || b.slug}
                    layout
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={cardViewport}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, ease, delay: (i % 3) * 0.1 }}
                  >
                    <article className="group relative flex h-full flex-col">
                      {/* Category + date */}
                      <div className="flex items-start justify-between gap-3 border-b border-black/10 pb-2">
                        <p className="text-[11px] font-medium uppercase tracking-wide text-black lg:text-xs">
                          {categoryLabel}
                        </p>
                        <time
                          dateTime={b.publishedAt}
                          className="shrink-0 text-[10px] uppercase tracking-wide text-black/60 lg:text-[11px]"
                        >
                          {dateStr}
                        </time>
                      </div>

                      {img ? (
                        <div className="relative mt-3 aspect-[408/235] overflow-hidden">
                          <Image
                            src={img}
                            alt={b.title}
                            fill
                            sizes="(min-width: 1024px) 408px, (min-width: 640px) 50vw, 100vw"
                            quality={100}
                            unoptimized
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                          />
                        </div>
                      ) : (
                        <div className="relative mt-3 aspect-[408/235] w-full bg-[#EBEBEB]" />
                      )}

                      <h3 className="mt-4 text-lg font-bold leading-snug text-black transition-colors duration-300 group-hover:text-[#43358F] lg:text-[22px]">
                        <Link href={`/blog/${b.slug}`} className="after:absolute after:inset-0">
                          {b.title}
                        </Link>
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-black/70 lg:text-[15px]">
                        {b.excerpt}
                      </p>

                      {/* Line that fills on hover */}
                      <span className="relative mt-4 block h-px bg-black/15">
                        <span className="absolute inset-y-0 left-0 w-0 bg-[#2FB36D] transition-all duration-500 ease-out group-hover:w-full" />
                      </span>

                      <div className="mt-3 flex items-center gap-2.5">
                        <span className="relative size-7 shrink-0 overflow-hidden rounded-full border border-brand-purple p-1 bg-white lg:size-8">
                          {logoSrc ? (
                            <Image
                              src={logoSrc}
                              alt=""
                              aria-hidden="true"
                              fill
                              sizes="28px"
                              quality={100}
                              unoptimized
                              className="object-contain"
                            />
                          ) : (
                            <div className="h-full w-full bg-[#43358F]/20 rounded-full" />
                          )}
                        </span>
                        <span className="text-xs text-black/70 lg:text-[13px]">{b.author}</span>
                      </div>
                    </article>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        )}

        {/* Load more */}
        {hasMore && (
          <div className="mt-10 flex justify-center lg:mt-[80px]">
            <button
              type="button"
              onClick={loadMore}
              disabled={loading}
              className="bg-brand-orange px-8 py-3 text-xs font-medium uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d63f14] hover:shadow-[0_10px_24px_rgba(240,75,29,0.4)] disabled:opacity-60 disabled:cursor-not-allowed lg:px-[38px] lg:py-[13px]"
            >
              {loading ? 'Loading…' : 'Load More'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
