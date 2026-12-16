import { useCallback, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';
import GalleryLightbox from '../Common/GalleryLightbox';
import BottomLeftSquare from '../Common/BottomLeftSquare';
import TopRightShape from '../Common/TopRightShape';

/* No static fallback — categories come only from the DB.
   Categories without a single usable image are dropped entirely,
   and the section itself renders nothing if no category remains. */

const PAGE_SIZE = 12; // shown first, and added by every "Load More"

/* ---------- Animations ---------- */
const ease = 'easeOut';
const headStagger = stagger(0.12);
const chipsStagger = stagger(0.05);
const tileViewport = { once: true, amount: 0.15 };

const chipIn = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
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

export default function GallerySection({ data = null }) {
  /* Section heading — DB only */
  const headingLight = data?.heading?.headingLight || '';
  const headingBold = data?.heading?.headingBold || '';
  const subtext = data?.heading?.subtext || '';

  /* Categories from the DB — keep only those with at least one usable image */
  const CATEGORIES = (data?.categories || [])
    .map((c) => ({
      slug: c.slug,
      name: c.name,
      images: (c.images || []).filter((im) => im?.url).map((im) => ({ src: im.url, alt: im.alt || '' })),
    }))
    .filter((c) => c.name && c.slug && c.images.length > 0);

  // Nothing to show — the whole section stays hidden
  if (CATEGORIES.length === 0) return null;

  const [activeId, setActiveId] = useState(CATEGORIES[0].slug);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [lightbox, setLightbox] = useState(null); // index of the open image, null = closed

  const category = CATEGORIES.find((c) => c.slug === activeId) || CATEGORIES[0];
  const total = category.images.length;
  const shown = category.images.slice(0, visible);

  const selectCategory = (id) => {
    if (id === activeId) return;
    setActiveId(id);
    setVisible(PAGE_SIZE); // every category starts again from the first 12
  };

  const closeLightbox = useCallback(() => setLightbox(null), []);

  // Images passed to the lightbox: ALL photos of the selected category (not only the visible ones)
  const lightboxImages = category.images.map((im, i) => ({
    src: im.src,
    alt: im.alt || `${category.name} photo ${i + 1}`,
  }));

  return (
    <section className="relative overflow-hidden bg-white bg-[url('/images/gallery/aims-ibs-bg-gallery.svg')] bg-[length:100%_auto] bg-top bg-no-repeat py-12 lg:pb-[100px] lg:pt-[110px]">
      {/* Top-right shape (separate image, add gallery-shap.webp) */}
      <TopRightShape color="bg-[#F04B1D]" />

      {/* Bottom-left square */}
      <BottomLeftSquare color="bg-[#F0C300]" size="size-8 lg:size-[49px]" />

      <div className="custom-container relative">
        {/* Heading */}
        <motion.div
          variants={headStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="text-center"
        >
          {(headingLight || headingBold) && (
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-[44px] lg:leading-tight">
              <span className="font-light">{headingLight}</span>
              <span className="font-semibold italic">{headingBold}</span>
            </motion.h2>
          )}
          {subtext && (
            <motion.p
              variants={fadeUp}
              className="mx-auto mt-4 max-w-[560px] text-sm leading-relaxed text-black/70 lg:mt-5 lg:text-base lg:leading-[1.7]"
            >
              {subtext}
            </motion.p>
          )}
        </motion.div>

        {/* Category tabs */}
        <motion.div
          variants={chipsStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          role="tablist"
          aria-label="Gallery categories"
          className="mx-auto mt-8 flex max-w-[1130px] flex-wrap justify-center gap-2 lg:mt-[117px] lg:gap-[10px]"
        >
          {CATEGORIES.map((c) => {
            const active = c.slug === activeId;
            return (
              <motion.button
                key={c.slug}
                variants={chipIn}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectCategory(c.slug)}
                className={`relative h-9 border px-3.5 text-xs font-medium transition-colors duration-300 lg:h-[35px] lg:text-[13px] ${
                  active
                    ? 'border-[#43358F] text-white'
                    : 'border-black/25 bg-white/70 text-black/60 hover:border-[#43358F] hover:text-[#43358F]'
                }`}
              >
                {/* Purple background slides to the selected tab */}
                {active && (
                  <motion.span
                    layoutId="gallery-tab-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                    className="absolute inset-0 bg-[#43358F]"
                  />
                )}
                <span className="relative">{c.name}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Grid: 4 columns on desktop. It re-mounts when the category changes, so the photos animate in again */}
        <ul
          key={activeId}
          className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:mt-[55px] lg:grid-cols-4 lg:gap-[13px]"
        >
          {shown.map((im, i) => (
            <motion.li
              key={im.src}
              custom={i % 4}
              variants={tileIn}
              initial="hidden"
              whileInView="visible"
              viewport={tileViewport}
            >
              <button
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`Open photo ${i + 1} of ${total} in the gallery`}
                className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#E9E6F7] outline-none focus-visible:ring-2 focus-visible:ring-[#43358F]"
              >
                <Image
                  src={im.src.startsWith('http') ? im.src : process.env.IMG_PATH + im.src}
                  alt={`${category.name} photo ${i + 1}`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  quality={100}
                  unoptimized
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Hover tint */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#43358F]/0 transition-colors duration-300 group-hover:bg-[#43358F]/25"
                />

                {/* Arrow button (top-right) */}
                <span
                  aria-hidden="true"
                  className="absolute right-2 top-2 grid size-7 place-items-center bg-white text-[#43358F] shadow-md transition-all duration-300 group-hover:bg-brand-orange group-hover:text-white lg:right-[10px] lg:top-[10px] lg:size-8"
                >
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 lg:size-4" />
                </span>
              </button>
            </motion.li>
          ))}
        </ul>

        {/* Load more: appears only while this category still has more photos */}
        {visible < total && (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 1 }}
            className="mt-8 flex flex-col items-center gap-3 lg:mt-12"
          >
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
          </motion.div>
        )}
      </div>

      {/* Popup gallery (separate component) */}
      <GalleryLightbox
        images={lightboxImages}
        index={lightbox}
        title={category.name}
        onIndexChange={setLightbox}
        onClose={closeLightbox}
      />
    </section>
  );
}
