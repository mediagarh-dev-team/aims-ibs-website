'use client';
import { useCallback, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';
import GalleryLightbox from '../Common/GalleryLightbox';

const PAGE_SIZE = 12; // shown first, and added by every "Load More" (the button appears only if a tab has more)

/* ---------- Animations ---------- */
const ease = 'easeOut';
const headStagger = stagger(0.12);
const tileViewport = { once: true, amount: 0.15 };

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

export default function AdventureTrip({ data }) {
  if (!data || !data.tabs || data.tabs.length === 0) return null;

  const TABS = data.tabs;

  const [activeId, setActiveId] = useState(TABS[0].id);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [lightbox, setLightbox] = useState(null);

  const tab = TABS.find((t) => t.id === activeId);
  const total = tab.images.length;
  const shown = tab.images.slice(0, visible);

  const selectTab = (id) => {
    if (id === activeId) return;
    setActiveId(id);
    setVisible(PAGE_SIZE);
  };
  const closeLightbox = useCallback(() => setLightbox(null), []);

  // The popup gets ALL photos of the selected tab
  const lightboxImages = tab.images.map((im, i) => ({
    src: im.url || process.env.IMG_PATH + im.src,
    alt: im.alt || `${tab.label} photo ${i + 1}`,
  }));

  return (
    <section className="relative overflow-hidden bg-[#F6F4FD] py-12 lg:pb-[100px] lg:pt-[100px]">
      {/* Bottom-left yellow square */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease }}
        className="absolute bottom-0 left-0 size-8 origin-bottom-left bg-[#F5C400] lg:size-[50px]"
      />

      <div className="custom-container">
        <motion.div
          variants={headStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-[48px] lg:leading-tight"
            dangerouslySetInnerHTML={{
              __html: data.heading || 'Adventure Learning <span class="font-semibold italic">Trip</span>',
            }}
          />
          <motion.p variants={fadeUp} className="mt-3 text-lg text-brand-orange lg:mt-5 lg:text-[21px]">
            {data.subheading || 'Adrenaline Shot for Career Growth'}
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-[790px] text-sm leading-relaxed text-black/70 lg:mt-5 lg:text-[16px] lg:leading-[1.75]"
          >
            {data.description ||
              'The programme tests and develops essential qualities such as team building, endurance, consistency, hard work, smart work, adaptability and perseverance.'}
          </motion.p>

          {/* Tabs */}
          <motion.div
            variants={fadeUp}
            role="tablist"
            aria-label="Adventure learning trip groups"
            className="mt-6 flex flex-wrap gap-2 lg:mt-[45px] lg:gap-[10px]"
          >
            {TABS.map((t) => {
              const on = t.id === activeId;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => selectTab(t.id)}
                  className={`relative h-10 border px-4 text-xs font-semibold transition-colors duration-300 lg:h-[53px] lg:px-[26px] lg:text-[16px] ${
                    on
                      ? 'border-[#43358F] text-white'
                      : 'border-[#C9C2EE] bg-white text-[#43358F] hover:border-[#43358F]'
                  }`}
                >
                  {/* Purple background slides to the selected tab */}
                  {on && (
                    <motion.span
                      layoutId="adventure-tab-bg"
                      transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                      className="absolute inset-0 bg-[#43358F]"
                    />
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Grid: 4 columns on desktop. It re-mounts when the tab changes, so the photos animate in again */}
        <ul key={activeId} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[45px] lg:grid-cols-4 lg:gap-6">
          {shown.map((im, i) => (
            <motion.li
              key={im.url || im.publicId || i}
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
                className="group block w-full bg-[linear-gradient(135deg,#6C5CD4_0%,#8A63DA_50%,#6C5CD4_100%)] p-3 outline-none transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(108,92,212,0.4)] focus-visible:ring-2 focus-visible:ring-[#43358F] lg:p-[15px]"
              >
                <span className="relative block aspect-[182/150] w-full overflow-hidden">
                  <Image
                    src={im.url || process.env.IMG_PATH + im.src}
                    alt={im.alt || `${tab.label} adventure learning trip, photo ${i + 1}`}
                    fill
                    sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                    quality={100}
                    unoptimized
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Arrow box (top-right) */}
                  <span
                    aria-hidden="true"
                    className="absolute right-2 top-2 grid size-6 place-items-center bg-white text-[#43358F] shadow-md transition-all duration-300 group-hover:bg-brand-orange group-hover:text-white lg:right-3 lg:top-3 lg:size-[30px]"
                  >
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 lg:size-4" />
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </ul>

        {/* Load more: appears only while this tab still has more photos */}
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

      <GalleryLightbox
        images={lightboxImages}
        index={lightbox}
        title={tab.label}
        onIndexChange={setLightbox}
        onClose={closeLightbox}
      />
    </section>
  );
}
