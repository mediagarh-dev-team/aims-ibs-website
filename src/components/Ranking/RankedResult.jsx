'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

/* ─────────────────────────────────────────────
   Stats data
───────────────────────────────────────────── */
const stats = [
  {
    value: '26',
    label: 'Years in Management Education',
  },
  {
    value: '8200+',
    label: 'Alumni working in 16 countries & 28 cities',
  },
  {
    value: '7',
    label: 'Partner institutions in 4 countries',
  },
];

/* ─────────────────────────────────────────────
   Motion variants
───────────────────────────────────────────── */
const sectionVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

// Stagger children inside left block
const textContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

const statRowVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

// Right image: zoom-in + fade
const imgVariants = {
  hidden: { opacity: 0, scale: 1.06, x: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 },
  },
};

// Decorative shapes
const shapeVariants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: (delay) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: 'backOut', delay },
  }),
};

const squareVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: 'backOut', delay: 0.5 } },
};

/* ─────────────────────────────────────────────
   Component
───────────────────────────────────────────── */
export default function RankedResult() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="relative overflow-hidden bg-[#43358F]"
    >
      {/* ══════════════════════════════════
          Decorative shapes
      ══════════════════════════════════ */}

      {/* Top-left — orange dot grid */}
      <motion.div
        custom={0.1}
        variants={shapeVariants}
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-4 h-14 w-14
                   sm:left-6 sm:top-6 sm:h-16 sm:w-16
                   lg:left-8 lg:top-8 lg:h-20 lg:w-20"
      >
        <Image
          src={process.env.IMG_PATH + 'images/ranking/Group_159.webp'}
          alt=""
          fill
          className="object-contain"
          unoptimized
        />
      </motion.div>

      {/* Top-right — violet/light dot grid */}
      <motion.div
        custom={0.15}
        variants={shapeVariants}
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-4 h-14 w-14
                   sm:right-6 sm:top-6 sm:h-16 sm:w-16 lg:right-8 lg:top-8 lg:h-20 lg:w-20"
      >
        <Image
          src={process.env.IMG_PATH + 'images/ranking/Group_157.webp'}
          alt=""
          fill
          className="object-contain"
          unoptimized
        />
      </motion.div>

      {/* Bottom-right — solid orange square */}
      <motion.span
        variants={squareVariants}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-10 w-7 bg-brand-orange
                   lg:h-[90px] lg:w-[60px]"
      />
      <motion.span
        variants={squareVariants}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-5 w-16 bg-brand-orange
                   lg:h-[50px] lg:w-[150px]"
      />

      {/* ══════════════════════════════════
          Main two-column layout
      ══════════════════════════════════ */}
      <div className="custom-container relative z-10 py-20 xl:py-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-14 xl:gap-20">
          {/* ── LEFT: Text content + Stats ── */}
          <motion.div variants={textContainerVariants} className="flex-1 lg:max-w-[60%]">
            {/* Heading */}
            <motion.h2
              variants={fadeUp}
              className="text-[30px] leading-tight text-white lg:text-[34px] xl:text-[48px] flex gap-2"
            >
              Unbeatable <span className="block font-bold italic">Legacy</span>
            </motion.h2>

            {/* Stats List */}
            <motion.dl
              variants={fadeUp}
              className="mt-7 divide-y divide-white/20 border-y border-white/20 sm:mt-8 xl:mt-10"
            >
              {stats.map((item) => (
                <motion.div
                  key={item.label}
                  variants={statRowVariants}
                  className="grid grid-cols-[105px_1fr] items-center gap-4 py-4
                             sm:grid-cols-[140px_1fr] sm:gap-6 sm:py-5
                             xl:grid-cols-[165px_1fr] xl:gap-8 xl:py-6"
                >
                  <dt className="text-[28px] font-bold leading-none tracking-tight text-white sm:text-[36px] xl:text-[42px]">
                    {item.value}
                  </dt>
                  <dd className="text-[13px] font-normal leading-snug text-white/95 sm:text-[15px] xl:text-[17px]">
                    {item.label}
                  </dd>
                </motion.div>
              ))}
            </motion.dl>
          </motion.div>

          {/* ── RIGHT: Campus / Students photo ── */}
          <motion.div variants={imgVariants} className="w-full overflow-hidden lg:flex-1">
            <div className="relative aspect-square w-full overflow-hidden">
              <Image
                src={process.env.IMG_PATH + 'images/ranking/Rectangle_3466939.webp'}
                alt="AIMS IBS students sitting on campus steps"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover object-center"
                quality={100}
                unoptimized
              />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}