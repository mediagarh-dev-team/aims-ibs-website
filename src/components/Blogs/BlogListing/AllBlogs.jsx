'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';

/* ---------- JSON data ---------- */
const CATEGORIES = [
  'Community Building',
  'AI',
  'Strategy',
  'Student Experience',
  'Technology',
  'Global Exposure',
  'Business',
];

const INITIAL = 12; // cards shown first
const STEP = 6; // cards added by each "Load More"

// PLACEHOLDER blogs (same text as the design). Replace with your real blogs:
// { slug, title, excerpt, date, iso, tags (shown on the card), categories (used by the filters) }
// Image of blog number N is images/blogs/blog-N.webp (N = position in this list).
const BLOGS = Array.from({ length: 18 }, (_, i) => ({
  slug: `how-to-prepare-for-cat-2025-${i + 1}`,
  title: 'How to Prepare for CAT 2025 – MBA Entrance Exam Guide',
  excerpt: 'When it comes to MBA entrance exams, the Common Admission Test (CAT) is the most popular name that pops up',
  date: 'October 27, 2026',
  iso: '2026-10-27',
  tags: ['Education', 'Higher Education'],
  categories: [CATEGORIES[i % CATEGORIES.length], CATEGORIES[(i + 3) % CATEGORIES.length]], // placeholder
  author: 'Team AIMS IBS',
  img: `images/blogs/recent-blog-img-1.webp`,
}));

/* ---------- Animations ---------- */
const ease = 'easeOut';
const headStagger = stagger(0.12);
const chipsStagger = stagger(0.06);
const cardViewport = { once: true, amount: 0.2 };

const chipIn = {
  hidden: { opacity: 0, y: 12, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease } },
};

export default function AllBlogs() {
  const [selected, setSelected] = useState([]); // multi-select
  const [count, setCount] = useState(INITIAL);

  // No filter selected = all blogs. Several selected = blogs that match ANY of them.
  const filtered = selected.length === 0 ? BLOGS : BLOGS.filter((b) => b.categories.some((c) => selected.includes(c)));
  const shown = filtered.slice(0, count);

  const toggle = (cat) => {
    setSelected((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
    setCount(INITIAL);
  };
  const clearAll = () => {
    setSelected([]);
    setCount(INITIAL);
  };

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
          <motion.div variants={chipsStagger} className="mt-5 flex flex-wrap gap-2.5 lg:mt-[50px] lg:gap-3">
            {CATEGORIES.map((c) => {
              const on = selected.includes(c);
              return (
                <motion.button
                  key={c}
                  variants={chipIn}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(c)}
                  className={`inline-flex h-9 items-center border px-3.5 text-xs font-semibold transition-colors duration-300 lg:h-[34px] lg:px-4 lg:text-sm ${
                    on
                      ? 'border-[#F2C300] bg-[#F2C300] text-black'
                      : 'border-black/30 bg-white text-black/60 hover:border-black hover:text-black'
                  }`}
                >
                  {c}
                  {/* The cross appears only when the chip is selected; clicking the chip again removes it */}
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
        </motion.div>

        {/* Blog cards */}
        {filtered.length === 0 ? (
          <div className="mt-12 text-center">
            <p className="text-sm text-black/60 lg:text-base">No blogs found for the selected categories.</p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-4 text-sm font-medium text-[#43358F] underline underline-offset-4 hover:text-brand-orange"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <ul className="relative mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-y-[67px]">
            <AnimatePresence mode="popLayout">
              {shown.map((b, i) => (
                <motion.li
                  key={b.slug}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={cardViewport}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease, delay: (i % 3) * 0.1 }}
                >
                  <article className="group relative flex h-full flex-col">
                    {/* Tags + date */}
                    <div className="flex items-start justify-between gap-3 border-b border-black/10 pb-2">
                      <p className="text-[11px] font-medium uppercase tracking-wide text-black lg:text-xs">
                        {b.tags.join(', ')}
                      </p>
                      <time
                        dateTime={b.iso}
                        className="shrink-0 text-[10px] uppercase tracking-wide text-black/60 lg:text-[11px]"
                      >
                        {b.date}
                      </time>
                    </div>

                    <div className="relative mt-3 aspect-[408/235] overflow-hidden">
                      <Image
                        src={process.env.IMG_PATH + b.img}
                        alt={b.title}
                        fill
                        sizes="(min-width: 1024px) 408px, (min-width: 640px) 50vw, 100vw"
                        quality={100}
                        unoptimized
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    </div>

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
                      <span className="relative size-7 shrink-0 overflow-hidden rounded-full border border-brand-purple lg:size-8">
                        <Image
                          src={process.env.IMG_PATH + 'images/logo.svg'}
                          alt=""
                          aria-hidden="true"
                          fill
                          sizes="28px"
                          quality={100}
                          unoptimized
                          className="object-contain"
                        />
                      </span>
                      <span className="text-xs text-black/70 lg:text-[13px]">{b.author}</span>
                    </div>
                  </article>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}

        {/* Load more */}
        {count < filtered.length && (
          <div className="mt-10 flex justify-center lg:mt-[80px]">
            <button
              type="button"
              onClick={() => setCount((c) => c + STEP)}
              className="bg-brand-orange px-8 py-3 text-xs font-medium uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d63f14] hover:shadow-[0_10px_24px_rgba(240,75,29,0.4)] lg:px-[38px] lg:py-[13px]"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
