import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';
import BottomLeftSquare from '../Common/BottomLeftSquare';

/* No static fallback — years and images come only from the DB.
   Year tabs without a single usable image are dropped, and the section
   hides itself when nothing managed remains. */

const PAGE_SIZE = 12; // shown first, and added by every "Load More"

/* ---------- Animations ---------- */
const ease = 'easeOut';
const headStagger = stagger(0.12);
const tileViewport = { once: true, amount: 0.15 };

const boxesLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};
const boxesRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};
// Tiles rise in; the delay depends on the column so each row cascades left to right
const tileIn = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (col) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease, delay: col * 0.08 },
  }),
};

/** Map DB years to render shape, dropping empty ones */
function buildYears(data) {
  return (data?.years || [])
    .map((y) => ({
      id: y.id || '',
      label: y.label || y.id || '',
      images: (y.images || []).filter((im) => im?.url).map((im) => ({ src: im.url, alt: im.alt || '' })),
    }))
    .filter((y) => y.id && y.images.length > 0);
}

export default function GlobalCredentials({ data = null }) {
  const headingLight = data?.headingLight || '';
  const headingBold = data?.headingBold || '';
  const subtext = data?.subtext || '';

  const YEARS = buildYears(data);

  // Nothing managed — the whole section stays hidden
  if (!YEARS.length) return null;

  const [activeId, setActiveId] = useState(data?.defaultYear || YEARS[0].id);
  const [visible, setVisible] = useState(PAGE_SIZE);

  const year = YEARS.find((y) => y.id === activeId) ?? YEARS[0];
  const total = year.images.length;
  const shown = year.images.slice(0, visible);

  const selectYear = (id) => {
    if (id === activeId) return;
    setActiveId(id);
    setVisible(PAGE_SIZE); // every year starts again from the first photos
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="relative overflow-hidden bg-white bg-[url('/images/gallery/credentials-section-grid.svg')] bg-contain bg-top py-12 lg:pb-[100px] lg:pt-[100px]"
    >
      {/* 3x3 boxes, top-left and top-right (images) */}
      <motion.div
        aria-hidden="true"
        variants={boxesLeft}
        className="pointer-events-none absolute left-4 top-4 h-5 w-11 bg-[url('/images/gallery/credentials-shap-1.svg')] bg-contain bg-left bg-no-repeat md:left-8 md:h-7 md:w-16 2xl:left-[2.5%] 2xl:top-[98px] 2xl:h-9 2xl:w-[60px]"
      />
      <motion.div
        aria-hidden="true"
        variants={boxesRight}
        className="pointer-events-none absolute right-4 top-4 h-5 w-11 bg-[url('/images/gallery/credentials-shap-2.svg')] bg-contain bg-right bg-no-repeat md:right-8 md:h-7 md:w-16 2xl:right-[3.9%] 2xl:top-[98px] 2xl:h-9 2xl:w-[60px]"
      />

      {/* Bottom-left yellow square */}
      <BottomLeftSquare color="bg-[#F5C400]" size="size-8 lg:size-[49px]" />

      <div className="custom-container relative">
        {/* Heading + text */}
        <motion.div variants={headStagger} className="mx-auto max-w-[1000px] text-center">
          {(headingLight || headingBold) && (
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-[46px] lg:leading-tight">
              <span className="font-light">{headingLight} </span>
              <span className="font-semibold italic">{headingBold}</span>
            </motion.h2>
          )}
          {subtext && (
            <motion.p
              variants={fadeUp}
              className="mt-4 text-sm leading-relaxed text-black/70 lg:mt-5 lg:text-base lg:leading-[1.75]"
            >
              {subtext}
            </motion.p>
          )}
        </motion.div>

        {/* Year tabs */}
        <motion.div
          variants={fadeUp}
          role="tablist"
          aria-label="Credentials by year"
          className="mt-6 flex flex-wrap justify-center gap-2 lg:mt-[52px] lg:gap-3"
        >
          {YEARS.map((y) => {
            const on = y.id === activeId;
            return (
              <button
                key={y.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => selectYear(y.id)}
                className={`relative h-10 border px-4 text-xs font-semibold transition-colors duration-300 lg:h-12 lg:min-w-[150px] lg:text-sm ${
                  on
                    ? 'border-brand-orange text-white'
                    : 'border-[#CFD8F3] bg-white text-black hover:border-brand-orange hover:text-brand-orange'
                }`}
              >
                {/* Orange background slides to the selected year */}
                {on && (
                  <motion.span
                    layoutId="credential-year-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                    className="absolute inset-0 bg-brand-orange"
                  />
                )}
                <span className="relative">{y.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Grid: 4 cards in a row on desktop. It re-mounts when the year changes, so the photos animate in again */}
        <ul key={activeId} className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {shown.map((im, i) => (
            <motion.li
              key={im.src}
              custom={i % 4}
              variants={tileIn}
              initial="hidden"
              whileInView="visible"
              viewport={tileViewport}
            >
              <div className="group relative aspect-[228/177] overflow-hidden border border-black/10 bg-[#EEF0F8] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(67,53,143,0.25)]">
                <Image
                  src={im.src.startsWith('http') ? im.src : process.env.IMG_PATH + im.src}
                  alt={im.alt || `Global credentials ${year.label}, photo ${i + 1}`}
                  fill
                  sizes="(min-width: 1024px) 302px, (min-width: 768px) 33vw, 50vw"
                  quality={100}
                  unoptimized
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                {/* Hover tint */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#43358F]/0 transition-colors duration-300 group-hover:bg-[#43358F]/20"
                />
              </div>
            </motion.li>
          ))}
        </ul>

        {/* Load more: only while this year still has photos */}
        {visible < total && (
          <div className="mt-8 flex flex-col items-center gap-3 lg:mt-12">
            <p className="text-xs text-black/50 lg:text-sm">
              Showing {Math.min(visible, total)} of {total} photos
            </p>
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="bg-brand-orange px-8 py-3 text-xs font-medium uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d63f14] hover:shadow-[0_10px_24px_rgba(240,75,29,0.4)] lg:px-[38px] lg:py-[13px]"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </motion.section>
  );
}
