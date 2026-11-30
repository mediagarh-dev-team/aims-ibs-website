"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import RankedResult from "./RankedResult";

/* ─────────────────────────────────────────────
   Data — Media & Research Ranking cards
───────────────────────────────────────────── */
const MEDIA_CARDS = [
  {
    id: 1,
    cardBg: "images/ranking/Container.webp",
    /* white logo panel image */
    logo: "images/ranking/image_39.webp",
    logoAlt: "BW BusinessWorld logo",
    badge: "Awarded among",
    title: "Leading Business Schools in India — By Education Stalwarts",
  },
  {
    id: 2,
    cardBg: "images/ranking/Container-1.webp",
    logo: "images/ranking/Container-2.webp",
    logoAlt: "India Today logo",
    badge: "Awarded as",
    title: "Asia’s Best Emerging Business School — By World Education Cong & CMO Asia",
  },
  {
    id: 3,
    cardBg: "images/ranking/Container-3.webp",
    logo: "images/ranking/Container-4.webp",
    logoAlt: "Business Standard logo",
    badge: "India Elite Education & Institutional Excellence Awards & Conference 2024",
    title: "Recognized for Education Standards, Administration & Placements",
  },
];


/* ─────────────────────────────────────────────
   Framer-motion variants
───────────────────────────────────────────── */
const sectionVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const headingVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ─────────────────────────────────────────────
   Media Card Component
───────────────────────────────────────────── */
function MediaCard({ cardBg, logo, logoAlt, badge, title }) {
  return (
    <motion.article
      variants={cardVariants}
      className="group relative flex flex-col overflow-hidden"
    >
      {/* Full card background image */}
      <div className="relative aspect-[200/150] md:aspect-[245/260] w-full overflow-hidden">
        <Image
          src={process.env.IMG_PATH + cardBg}
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          quality={100}
          unoptimized
        />

        {/* White logo panel — top portion */}
        <div className="bg-white w-full p-8 " style={{ height: "60%" }}>
          <div className="relative h-full w-full">
            <Image
              src={process.env.IMG_PATH + logo}
              alt={logoAlt}
              fill
              sizes="100vw"
              className="object-contain"
              quality={100}
              unoptimized
            />
          </div>
        </div>

        {/* Bottom text */}
        <div className="relative px-8 pb-8 sm:px-10 sm:pb-10 lg:px-12 lg:pb-12">
          <p className="text-[12px] text-white sm:text-[14px] text-center md:text-start">
            {badge}
          </p>
          <p className="mt-1 md:mt-2 text-[16px] leading-snug text-white sm:text-[20px] lg:text-[22px] text-center md:text-start">
            {title}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

/* ─────────────────────────────────────────────
   Main Component
───────────────────────────────────────────── */
export default function ResearchRanking() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="relative overflow-hidden bg-white py-14 lg:py-20 xl:py-24"
    >
      <div className="custom-container relative z-10">
        {/* ══════════════════════════════════
            Block 1 — Credible Media & Research Rankings
        ══════════════════════════════════ */}
        <motion.h2
          variants={headingVariants}
          className="text-center text-[28px] lg:text-[34px] xl:text-[48px] "
        >
          <span>Credible Media &amp; </span>
          <span className="font-bold italic">Research Rankings</span>
        </motion.h2>

        {/* 3 media cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6 xl:gap-7">
          {MEDIA_CARDS.map((card) => (
            <MediaCard key={card.id} {...card} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
