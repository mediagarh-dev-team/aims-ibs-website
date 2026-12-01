'use client';

import { motion } from 'framer-motion';
/* ─────────────────────────────────────────────
   Data
───────────────────────────────────────────── */
const ROW_1 = [
  {
    id: 'r1-1',
    rank: '#20',
    badge: 'Ranked among the',
    logo: 'images/ranking/20.webp',
    title: 'Top 20 B-Schools in South India',
    subtitle: "By Times of India B-School Survey",
  },
  {
    id: 'r1-2',
    rank: '#50',
    badge: 'Times B-School Ranking 2025',
    logo: 'images/ranking/50.webp',
    title: '50th All India | 14th South India',
  },
  {
    id: 'r1-3',
    rank: '#46',
    badge: 'IIRF 2025',
    logo: 'images/ranking/46.webp',
    title: '46th Best B-School in India',
  },
];
const VARIOUS_RANKINGS = [
  {
    id: 'vr-1',
    rank: '#36',
    title: 'In India',
  },
  {
    id: 'vr-2',
    rank: '#8',
    title: 'In Industry Interface',
  },
  {
    id: 'vr-3',
    rank: '#2',
    title: 'In Infrastructure',
  },
  {
    id: 'vr-4',
    rank: '#9',
    title: 'Top B-Schools in South Zone',
  },
  {
    id: 'vr-5',
    rank: '17th',
    title: 'Best for Return on Investment in India',
  },
  {
    id: 'vr-6',
    rank: '4th',
    title: 'Best for Highest Overall Salary',
  },
  {
    id: 'vr-7',
    rank: 'Top 100',
    title: 'Ranked among Top 100 B-Schools',
  },
];

/* ─────────────────────────────────────────────
   Motion variants
───────────────────────────────────────────── */
const sectionVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const headingVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 44 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const variousCardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const dotVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: (delay) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: 'backOut', delay },
  }),
};
/* ─────────────────────────────────────────────
   RankCard
───────────────────────────────────────────── */
function RankCard({ rank, badge, title, logo, subtitle }) {
  return (
    <motion.div variants={cardVariants} className="flex flex-col max-w-[200px] md:max-w-[340px] w-full">
      {/* Large rank number */}
      <img
        src={process.env.IMG_PATH + logo}
        alt={`Rank ${rank}`}
        className="h-full w-full max-h-[60px] sm:max-h-[120px] object-contain object-center sm:object-left"
      />

      {/* Small badge */}
      <span className="mt-3 block text-[14px] leading-tight text-[#212121] font-[var(--font-sans)] sm:text-[18px] text-center sm:text-start">
        {badge}
      </span>

      {/* Description */}
      <span className="mt-1 block max-w-[340px] text-[13px] text-[#212121] font-[var(--font-sans)] font-semibold leading-snug text-black sm:text-[16px] text-center sm:text-start">
        {title}
      </span>
      {subtitle && <span className="block text-[12px] text-[#F04B1D] font-[var(--font-sans)] sm:text-[14px] text-center sm:text-start font-medium">
        By Times of India B-School Survey
      </span>}
    </motion.div>
  );
}
function VariousRankCard({ rank, title }) {
  return (
    <motion.div
      variants={variousCardVariants}
      className="flex min-h-[100px] md:min-h-[145px] flex-col justify-start bg-white p-5 shadow-[0_2px_10px_rgba(33,33,33,0.03)] sm:min-h-[160px] sm:p-6"
    >
      {/* Top orange accent bar */}
      <span
        aria-hidden="true"
        className="mb-3.5 block h-[2px] w-5 bg-[#E85D04] sm:mb-4"
      />

      {/* Rank value */}
      <p className="font-[var(--font-sans)] text-[28px] font-bold leading-none tracking-tight text-[#3E2F8E] sm:text-[32px] xl:text-[36px]">
        {rank}
      </p>

      {/* Description */}
      <p className="mt-3 font-[var(--font-sans)] text-[13px] font-semibold leading-snug text-[#212121] sm:text-[17px]">
        {title}
      </p>
    </motion.div>
  );
}
/* ─────────────────────────────────────────────
   Main
───────────────────────────────────────────── */
export default function NationalRanking() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="relative overflow-hidden bg-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/ranking/Placement.webp')", opacity: 0.55 }}
      />
      <motion.span
        custom={0.3}
        variants={dotVariants}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-8 w-8 bg-[#F0C300] lg:h-12 lg:w-10 aspect-square"
      />

      {/* ══════════════════════════════════════
          Content
      ══════════════════════════════════════ */}
      <div className="custom-container relative z-10 py-14 lg:py-20 xl:py-24">

        {/* Heading */}
        <motion.h2
          variants={headingVariants}
          className="mb-12 text-[var(--color-brand-black)] text-center text-[30px] lg:text-[34px] xl:text-[48px] lg:mb-16"
        >
          <span >National </span>
          <span className="font-bold italic">Rankings</span>
        </motion.h2>

        {/* Row 1 — 3 items */}
        <div className="grid grid-cols-1 gap-6 md:gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-0  justify-items-center">
          {ROW_1.map((item) => (
            <RankCard key={item.id} {...item} />
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.08 }}
          className="mt-14 bg-[#F3F1F8]/95 p-6 backdrop-blur-[2px] sm:mt-16 sm:p-8 lg:mt-20 lg:p-10 xl:p-12"
        >
          <motion.h3
            variants={headingVariants}
            className="font-[var(--font-sans)] text-[22px] leading-snug text-[#212121] sm:text-[26px] xl:text-[32px]"
          >
            <span>Various </span>
            <span className="font-bold italic">Rankings</span>
          </motion.h3>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:gap-6">
            {VARIOUS_RANKINGS.map((item) => (
              <VariousRankCard key={item.id} rank={item.rank} title={item.title} />
            ))}
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
}
