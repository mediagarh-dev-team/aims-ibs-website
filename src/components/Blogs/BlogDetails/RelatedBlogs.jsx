'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeUp, stagger, viewport } from '@/_lib/motion';

/* ---------- Image resolver ---------- */
function resolveImg(url) {
  if (!url) return null;
  if (url.startsWith('http')) return url;
  return `/${url.replace(/^\//, '')}`;
}

/* ---------- Animations ---------- */
const ease = 'easeOut';
const sectionStagger = stagger(0.15);
const gridStagger = stagger(0.12);

const cardIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};
const squarePop = {
  hidden: { opacity: 0, scale: 0 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease, delay: 0.4 } },
};

export default function RelatedBlogs({ currentSlug }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchRelated() {
      try {
        const res = await fetch('/api/blogs/recent');
        if (!res.ok) return;
        const json = await res.json();
        const all = json?.data ?? [];
        const filtered = all.filter((p) => p.slug !== currentSlug).slice(0, 3);
        setPosts(filtered);
      } catch {
        // silently ignore
      }
    }
    fetchRelated();
  }, [currentSlug]);

  return (
    <motion.section
      variants={sectionStagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="relative overflow-hidden bg-white bg-[url('/images/home/gird-bg-img.webp')] bg-cover bg-center py-12 lg:pb-[100px] lg:pt-[95px]"
    >
      {/* Bottom-left cyan square */}
      <motion.span
        aria-hidden="true"
        variants={squarePop}
        className="absolute bottom-0 left-0 size-8 origin-bottom-left bg-[#4CC3F0] lg:size-[51px]"
      />

      <div className="custom-container">
        <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl lg:leading-tight">
            <span className="font-light">AIMS IBS </span>
            <span className="font-semibold italic">Look Through</span>
          </h2>

          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 bg-brand-orange px-6 py-3 text-xs font-medium uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d63f14] hover:shadow-[0_10px_24px_rgba(240,75,29,0.4)] lg:px-[30px] lg:py-[14px]"
          >
            View More
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        {posts.length > 0 && (
          <motion.ul
            variants={gridStagger}
            className="mt-8 grid gap-10 sm:grid-cols-2 lg:mt-[38px] lg:grid-cols-3 lg:gap-[22px]"
          >
            {posts.map((p) => {
              const img = resolveImg(p.coverImage?.url);
              const category = p.categories?.[0]?.name || 'General';
              const dateStr = p.publishedAt
                ? new Date(p.publishedAt).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })
                : '';

              return (
                <motion.li key={p.slug} variants={cardIn}>
                  <article className="group relative flex h-full flex-col">
                    <div className="flex items-center justify-between gap-3 border-b border-black/10 pb-2">
                      <span className="text-[10px] font-medium uppercase tracking-wide text-black lg:text-[11px]">
                        {category}
                      </span>
                      <time
                        dateTime={p.publishedAt}
                        className="text-[10px] uppercase tracking-wide text-black/60 lg:text-[11px]"
                      >
                        {dateStr}
                      </time>
                    </div>

                    {/* Same height for every image */}
                    <div className="relative mt-3 aspect-video w-full overflow-hidden">
                      {img ? (
                        <Image
                          src={img}
                          alt={p.title}
                          fill
                          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                          quality={100}
                          unoptimized
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                      ) : (
                        <div className="h-full w-full bg-[#EBEBEB]" />
                      )}
                    </div>

                    <h3 className="mt-4 text-lg font-bold leading-snug text-black transition-colors duration-300 group-hover:text-[#43358F] lg:text-[21px]">
                      <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">
                        {p.title}
                      </Link>
                    </h3>
                  </article>
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </div>
    </motion.section>
  );
}
