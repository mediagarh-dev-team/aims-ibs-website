'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { fadeUp } from '@/_lib/motion';

const TABS = [
  { id: 'core', label: 'Core Faculty', title: 'Core Faculty' },
  { id: 'international', label: 'International Faculty', title: 'International Faculty' },
];

/* ---------- Animations ---------- */
const ease = 'easeOut';
const topViewport = { once: true, amount: 0.4 };
const cardViewport = { once: true, amount: 0.2 };

// Card rises in (delay by column), then its parts follow one after another
const cardIn = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (col) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease, delay: col * 0.08, when: 'beforeChildren', staggerChildren: 0.08 },
  }),
};
// Faculty photo rises from the bottom of the image box
const photoIn = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};
const lineDraw = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.5, ease: 'easeInOut' } },
};

/* ---------- Shared card pieces ---------- */
// Frame image + 10px padding, white body inside
const frameCls =
  "group relative h-full bg-[#DDD0F2] bg-[url('/images/faculty/card-frame.svg')] bg-cover bg-no-repeat p-[10px] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(124,107,224,0.3)] lg:min-h-[410px]";

const nameCls =
  'break-words text-xl font-medium leading-tight text-black transition-colors duration-300 group-hover:text-[#43358F] lg:text-[15px] xl:text-lg 2xl:text-[24px]';

function getImgSrc(image) {
  if (!image?.url) return null;
  if (image.url.startsWith('http')) return image.url;
  return `/${image.url.replace(/^\//, '')}`;
}

function ShapeLayer() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[url('/images/faculty/faculty-shape.svg')] bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-110"
    />
  );
}

function CoreCard({ f, i }) {
  const imgSrc = getImgSrc(f.image);

  return (
    <motion.li
      custom={i % 5}
      variants={cardIn}
      initial="hidden"
      whileInView="visible"
      viewport={cardViewport}
      className="mx-auto w-full max-w-[300px] sm:max-w-none"
    >
      <article className={frameCls}>
        <div className="flex h-full flex-col bg-white">
          {/* Shape image + faculty photo (two separate images) */}
          <div className="relative aspect-[198/186] w-full overflow-hidden">
            <ShapeLayer />
            {imgSrc && (
              <motion.div variants={photoIn} className="absolute inset-0">
                <Image
                  src={imgSrc}
                  alt={f.image?.alt || f.name}
                  fill
                  sizes="220px"
                  quality={100}
                  unoptimized
                  className="origin-bottom object-cover object-bottom transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </motion.div>
            )}
          </div>

          <div className="flex flex-1 flex-col px-4 pb-5 pt-3 lg:px-[10px]">
            <motion.h3 variants={fadeUp} className={nameCls}>
              {f.name}
            </motion.h3>
            <motion.p variants={fadeUp} className="mt-2 text-[14px] font-medium italic leading-snug text-[#212121]">
              {f.qualification}
            </motion.p>
            <motion.span variants={lineDraw} className="my-3 block h-px origin-left bg-black/15" />
            <motion.p variants={fadeUp} className="text-[13px] leading-snug text-[#212121]">
              {f.areas}
            </motion.p>
          </div>
        </div>
      </article>
    </motion.li>
  );
}

function InternationalCard({ f, i }) {
  const imgSrc = getImgSrc(f.image);

  return (
    <motion.li
      custom={i % 5}
      variants={cardIn}
      initial="hidden"
      whileInView="visible"
      viewport={cardViewport}
      className="mx-auto w-full max-w-[300px] sm:max-w-none"
    >
      <article className={frameCls}>
        <div className="flex h-full flex-col bg-white">
          {/* Shape image + round faculty photo (two separate images) */}
          <div className="relative aspect-[198/186] w-full overflow-hidden">
            <ShapeLayer />
            <div className="absolute inset-x-0 top-[5%] flex justify-center">
              <motion.div
                variants={photoIn}
                className="relative aspect-square w-[85%] overflow-hidden rounded-full transition-transform duration-500 ease-out group-hover:scale-105"
              >
                {imgSrc && (
                  <Image
                    src={imgSrc}
                    alt={f.image?.alt || f.name}
                    fill
                    sizes="190px"
                    quality={100}
                    unoptimized
                    className="object-cover"
                  />
                )}
              </motion.div>
            </div>
          </div>

          <div className="flex flex-1 flex-col px-4 pb-5 pt-3 lg:px-5">
            <motion.h3 variants={fadeUp} className={nameCls}>
              {f.name}
            </motion.h3>
            <motion.p variants={fadeUp} className="mt-2 text-[13px] leading-snug text-black/80">
              {f.bio}
            </motion.p>
          </div>
        </div>
      </article>
    </motion.li>
  );
}

export default function Faculties({ coreFaculty, internationalFaculty }) {
  const [active, setActive] = useState('core');
  const tab = TABS.find((t) => t.id === active);

  // Dynamic data with fallback
  const coreData = coreFaculty?.members || [];
  const internationalData = internationalFaculty?.members || [];
  const intlIntro =
    internationalFaculty?.introText ||
    'At AIMS IBS, our international faculty bring global perspectives, diverse expertise, and decades of industry and academic experience.';

  const coreHeadingLight = coreFaculty?.headingLight || 'Meet Our';
  const coreHeadingBold = coreFaculty?.headingBold || 'Core Faculty';
  const intlHeadingLight = internationalFaculty?.headingLight || 'Meet Our';
  const intlHeadingBold = internationalFaculty?.headingBold || 'International Faculty';

  // If no data at all, show nothing or a placeholder
  if (coreData.length === 0 && internationalData.length === 0) {
    return (
      <section className="overflow-hidden border-t border-[#E6E1F7] bg-white py-12 lg:pb-[100px] lg:pt-[100px]">
        <div className="custom-container text-center text-[#999]">
          <p>No faculty data available. Please add faculty members from the admin panel.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden border-t border-[#E6E1F7] bg-white py-12 lg:pb-[100px] lg:pt-[100px]">
      <div className="custom-container">
        {/* Tabs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={topViewport}
          className="mx-auto flex max-w-[600px] border border-black/10"
          role="tablist"
        >
          {TABS.map((t) => {
            const isActive = active === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(t.id)}
                className={`relative flex-1 py-3.5 text-xs font-medium transition-colors duration-300 sm:text-sm lg:h-[63px] lg:text-[18px] ${
                  isActive ? 'text-white' : 'text-black hover:bg-[#EDEBFA]'
                }`}
              >
                {/* Purple background slides between the tabs */}
                {isActive && (
                  <motion.span
                    layoutId="faculty-tab-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                    className="absolute inset-0 bg-[#43358F]"
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Heading (+ intro for international) */}
        <div className="mt-8 text-center lg:mt-[69px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl lg:leading-tight">
                <span className="font-light">{active === 'core' ? coreHeadingLight : intlHeadingLight} </span>
                <span className="font-semibold italic">{active === 'core' ? coreHeadingBold : intlHeadingBold}</span>
              </h2>
              {active === 'international' && (
                <p className="mx-auto mt-4 max-w-[1000px] text-sm leading-relaxed text-black/70 lg:mt-5 lg:text-base lg:leading-[1.8]">
                  {intlIntro}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Cards (the grid re-mounts when the tab changes, so cards animate in again) */}
        <ul
          key={active}
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:mt-[49px] lg:grid-cols-4 lg:gap-8 xl:grid-cols-5 xl:gap-10 2xl:gap-[42px]"
        >
          {active === 'core'
            ? coreData.map((f, i) => <CoreCard key={i} f={f} i={i} />)
            : internationalData.map((f, i) => <InternationalCard key={i} f={f} i={i} />)}
        </ul>
      </div>
    </section>
  );
}
