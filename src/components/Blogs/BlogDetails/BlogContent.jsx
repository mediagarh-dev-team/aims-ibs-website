'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeLeft, fadeUp } from '@/_lib/motion';
import parse from 'html-react-parser';

/* ---------- Image resolver ---------- */
function resolveImg(url) {
  if (!url) return null;
  if (url.startsWith('http')) return url;
  return `/${url.replace(/^\//, '')}`;
}

/* ---------- Extract h2 headings from HTML for TOC ---------- */
function slugId(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '') // strip any inner tags
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/--+/g, '-')
    .slice(0, 60);
}

function extractHeadings(html) {
  if (!html) return [];
  const matches = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/gi)];
  return matches.map((m, i) => {
    const text = m[1].replace(/<[^>]+>/g, '').trim();
    const id = slugId(text) || `heading-${i}`;
    return { id, text };
  });
}

/* Inject id attributes into every h2 so scrolling works */
function injectHeadingIds(html) {
  if (!html) return '';
  let idx = 0;
  return html.replace(/<h2([^>]*)>(.*?)<\/h2>/gi, (_match, attrs, inner) => {
    // If id already present leave it
    if (/id=/i.test(attrs)) return _match;
    const text = inner.replace(/<[^>]+>/g, '').trim();
    const id = slugId(text) || `heading-${idx}`;
    idx++;
    return `<h2${attrs} id="${id}">${inner}</h2>`;
  });
}

// Offset accounts for the sticky site header (64px) + a small breathing gap
const SCROLL_OFFSET = 80;

/* ---------- SubscribeCard ---------- */
function SubscribeCard() {
  const [done, setDone] = useState(false);

  return (
    <div className="bg-[#43358F] p-6 text-white lg:p-[25px]">
      <h3 className="text-xl font-light lg:text-[22px]">Subscribe to stay in touch.</h3>
      <p className="mt-2 text-xs leading-relaxed text-white/80 lg:text-[13px]">
        All the latest buzz around events, excursions, free masterclasses, and case studies — delivered to your inbox,
        once every month.
      </p>

      {done ? (
        <p role="status" className="mt-8 text-sm font-medium lg:mt-[44px]">
          Thank you for subscribing!
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            // TODO: send the email to your API / newsletter service here
            setDone(true);
          }}
          className="mt-8 flex items-center gap-3 border-b border-white/40 pb-2 transition-colors focus-within:border-white lg:mt-[44px]"
        >
          <label htmlFor="blog-subscribe" className="sr-only">
            Email address
          </label>
          <input
            id="blog-subscribe"
            type="email"
            required
            placeholder="Enter your email"
            className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/70"
          />
          <button
            type="submit"
            aria-label="Subscribe"
            className="text-brand-orange transition-transform duration-300 hover:translate-x-1"
          >
            <ArrowRight className="size-7" strokeWidth={1.5} />
          </button>
        </form>
      )}
    </div>
  );
}

export default function BlogContent({ post }) {
  const processedHtml = injectHeadingIds(post?.content || '');
  const contentHeadings = extractHeadings(processedHtml);
  // Overview is a static first entry — always present when excerpt exists
  const headings = post?.excerpt ? [{ id: 'overview', text: 'Overview' }, ...contentHeadings] : contentHeadings;

  const [activeId, setActiveId] = useState(headings[0]?.id ?? '');
  const [tocOpen, setTocOpen] = useState(false); // mobile only

  // Click a TOC link: scroll so the heading rests SCROLL_OFFSET px below the top
  const goTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET, behavior: 'smooth' });
    setActiveId(id);
    setTocOpen(false);
  };

  // Active TOC link follows scroll position
  useEffect(() => {
    if (!headings.length) return;

    const onScroll = () => {
      let current = headings[0].id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top <= SCROLL_OFFSET + 12) current = h.id;
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [headings.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const logoSrc = resolveImg('images/logo.svg');

  return (
    <section className="bg-white py-10 lg:pb-[90px] lg:pt-[50px]">
      <div className="custom-container">
        <div className="grid gap-8 lg:grid-cols-[369fr_855fr] lg:gap-14">
          {/* Left: sticky logo + table of contents + subscribe */}
          <aside className="lg:sticky lg:top-[56px] lg:max-h-[calc(100svh-56px)] lg:self-start lg:overflow-y-auto [scrollbar-width:none]">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="flex items-center gap-3">
                <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-white border border-[#43358F] p-1.5">
                  {logoSrc ? (
                    <Image
                      src={logoSrc}
                      alt=""
                      aria-hidden="true"
                      fill
                      sizes="36px"
                      quality={100}
                      unoptimized
                      className="object-contain"
                    />
                  ) : (
                    <div className="h-full w-full bg-[#43358F]/20 rounded-full" />
                  )}
                </span>
                <span className="text-lg text-black">AIMS IBS</span>
              </div>

              {headings.length > 0 && (
                <div className="mt-6 lg:mt-[44px]">
                  <button
                    type="button"
                    onClick={() => setTocOpen((v) => !v)}
                    aria-expanded={tocOpen}
                    className="flex w-full items-center justify-between text-left lg:pointer-events-none"
                  >
                    <span className="text-sm font-bold text-black lg:text-[15px]">Table of Contents</span>
                    <ChevronDown
                      className={`size-4 transition-transform duration-300 lg:hidden ${tocOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-in-out lg:grid-rows-[1fr] ${
                      tocOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="mt-3 lg:mt-5">
                        {headings.map((h, i) => {
                          const active = activeId === h.id;
                          return (
                            <li key={h.id}>
                              <a
                                href={`#${h.id}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  goTo(h.id);
                                }}
                                className={`relative block py-1.5 pl-3 text-[13px] leading-snug transition-all duration-300 lg:text-sm ${
                                  active ? ' text-black' : 'text-black/55 hover:text-[#43358F]'
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className={`absolute inset-y-1 left-0 w-[3px] origin-top bg-[#43358F] transition-transform duration-300 ${
                                    active ? 'scale-y-100' : 'scale-y-0'
                                  }`}
                                />
                                {i + 1}. {h.text}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 hidden lg:block">
                <SubscribeCard />
              </div>
            </motion.div>
          </aside>

          {/* Right: article */}
          <div className="min-w-0">
            {/* Static Overview block — always shown */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="mb-6"
            >
              <h2 id="overview" className="text-xl font-bold leading-snug text-black lg:text-2xl">
                Overview
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-black lg:text-base">{post?.excerpt || ''}</p>
            </motion.div>

            <motion.article
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="blog-content-box"
            >
              {parse(processedHtml)}
            </motion.article>

            {/* Subscribe card moves below the article on mobile / tablet */}
            <div className="mt-10 lg:hidden">
              <SubscribeCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
