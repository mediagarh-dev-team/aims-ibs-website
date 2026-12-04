'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';

/* ---------- JSON data ---------- */
const LEADERS = [
  {
    name: 'Mr. Nagesh Ramanurthy',
    session: '\u201cMBA 2 to 20 Skills that Matter\u201d',
    area: 'Advisor, Consultant, Coach, Professional Speaker',
    img: 'images/industry-partner/leader-img-1.webp',
  },
  {
    name: 'Mr. Sujeet Jha',
    session: 'Workshop on Attitude, Confidence, and Communication',
    area: 'Director \u2013 L&D and Corporate Affairs, Excellenz Career Shapers',
    img: 'images/industry-partner/leader-img-2.webp',
  },
  {
    name: 'Mr. Jatinder Mohan',
    session: 'Session on Personal Excellence',
    area: 'Founder and Managing Partner, People Skills Inc.',
    img: 'images/industry-partner/leader-img-3.webp',
  },
  {
    name: 'Ms. Payal Nanaianij',
    session: 'What It Takes To Be Successful In Career & Life',
    area: 'Leadership Expert, Speaker, Executive Coach & NH Award Winning Author',
    img: 'images/industry-partner/leader-img-4.webp',
  },
  {
    name: 'Mr. Commodore M.B',
    session: 'Future Ready Industry 4.0 Eco-system: An L&T Success Story',
    area: '# Guest speaker',
    img: 'images/industry-partner/leader-img-5.webp',
  },
  {
    name: 'Ms. Asmitha Singh',
    session: 'Workshop on Financial Literacy',
    area: 'Trainer- Operations, Home Credit',
    img: 'images/industry-partner/leader-img-6.webp',
  },
  {
    name: 'Ms. Sowmya K',
    session: 'Workshop on Financial Literacy',
    area: 'Assistant Manager- Operations, Home Credit',
    img: 'images/industry-partner/leader-img-7.webp',
  },
  {
    name: 'Ms. Ramya Mohan',
    session: 'Workshop on Financial Literacy',
    area: 'Assistant Manager HR, Home Credit',
    img: 'images/industry-partner/leader-img-8.webp',
  },
  {
    name: 'Mr. Praveen Kumar H',
    session: 'Demystifying Business Analytics',
    area: 'Data Science Enthusiast, Speaker, Asst. Vice President \u2013 Wells Fargo',
    img: 'images/industry-partner/leader-img-9.webp',
  },
  {
    name: 'Mr. Venugopal Gupta',
    session: 'Latest Trends In Marketing',
    area: 'Ex \u2013 General Manager, Hindustan Aeronautics Ltd, Ex \u2013Godrej, BPL and Bajaj Ismtec',
    img: 'images/industry-partner/leader-img-10.webp',
  },
  {
    name: 'Mr. M S Bushan Kumar',
    session: 'Success & Winning Attitude',
    area: 'Head Coach, Gallop Bengaluru',
    img: 'images/industry-partner/leader-img-11.webp',
  },
  {
    name: 'Mr. BY Deepak Ravishankar',
    session: 'Workshop on Accounting & Financial Statements',
    area: 'An experienced accounts and finance professional with expertise in bookkeeping, accounting, taxation, statutory compliance, financial modeling, & audit, seeking to contribute to innovative companies.',
    img: 'images/industry-partner/leader-img-12.webp',
  },
  {
    name: 'Mr. Dr.M.Ambashankar',
    session: 'Hands-on Workshop on \u201cHow to Solve Case Studies\u201d',
    area: 'Head Coach, Gallop Bengaluru',
    img: 'images/industry-partner/leader-img-13.webp',
  },
  {
    name: 'Mr. Dr. C. Chandra Mouli',
    session: 'Ignite, Innovate, and Incubate: Fuelling India\u2019s Startup Ecosystem',
    area: 'Chief Executive Officer, AIC-SKU Confederation, (Supported by Atal Innovation Mission, NITI-Aayog, Govt. of India)',
    img: 'images/industry-partner/leader-img-14.webp',
  },
  {
    name: 'Mr.Tapesh Kumar Chandgothia',
    session: 'FinTech Revolution: Leveraging opportunities and overcoming challenges',
    area: 'An Assistant Manager, Investment Analytics State Street Bank, 12+ Years',
    img: 'images/industry-partner/leader-img-15.webp',
  },
];

const INITIAL_COUNT = 12; // cards shown first
const STEP = 6; // cards added by each "View More" click

/* ---------- Animations ---------- */
const ease = 'easeOut';
const headViewport = { once: true, amount: 0.5 };
const cardViewport = { once: true, amount: 0.2 };

// Left-column cards come from the left, right-column cards from the right
const cardIn = {
  hidden: (i) => ({ opacity: 0, y: 40, x: i % 2 === 0 ? -30 : 30 }),
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: { duration: 0.7, ease, when: 'beforeChildren', staggerChildren: 0.08 },
  },
};
// The leader rises from the bottom of the image box
const photoIn = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const lineDraw = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.6, ease: 'easeInOut' } },
};

export default function IndustryLeaders() {
  const [count, setCount] = useState(INITIAL_COUNT);
  const visible = LEADERS.slice(0, count);
  const hasMore = count < LEADERS.length;

  return (
    <section className="relative bg-white py-12 lg:pb-[100px] lg:pt-[100px]">
      {/* Top-right orange shape (add leaders-shap.webp) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease }}
        className="pointer-events-none absolute right-0 top-0 h-[70px] w-12 bg-[url('/images/about-us/bg-shap-5.webp')] bg-contain bg-right-top bg-no-repeat md:h-[100px] md:w-[62px] lg:h-[150px] lg:w-[93px]"
      />

      {/* Bottom-left yellow square */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease }}
        className="absolute bottom-0 left-0 size-8 origin-bottom-left bg-[#F5C400] lg:size-[45px]"
      />

      <div className="custom-container">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={headViewport}
          className="text-3xl sm:text-4xl lg:text-[44px] lg:leading-tight"
        >
          <span className="font-light">Industry </span>
          <span className="font-semibold italic">Leaders</span>
        </motion.h2>

        {/* Leader cards */}
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:mt-10 lg:gap-x-[22px] lg:gap-y-[26px]">
          {visible.map((l, i) => (
            <motion.li
              key={l.name}
              custom={i}
              variants={cardIn}
              initial="hidden"
              whileInView="visible"
              viewport={cardViewport}
            >
              <article className="group flex h-full min-h-[200px] overflow-hidden border border-[#8F82E0] bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(67,53,143,0.2)] lg:min-h-[298px]">
                {/* Image box: separate bg image + the leader photo on top */}
                <div className="relative w-[34%] shrink-0 overflow-hidden bg-[#B7A6F2] bg-[url('/images/industry-partner/bg-frame.webp')] bg-cover bg-center sm:w-[38%]">
                  <motion.div variants={photoIn} className="absolute inset-0">
                    <Image
                      src={process.env.IMG_PATH + l.img}
                      alt={l.name}
                      fill
                      sizes="(min-width: 1024px) 240px, 40vw"
                      quality={100}
                      unoptimized
                      className="origin-bottom object-cover object-bottom transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="flex min-w-0 flex-1 flex-col justify-center px-4 py-5 sm:px-6 lg:px-[33px] lg:py-8">
                  <motion.h3
                    variants={fadeUp}
                    className="text-lg font-light italic leading-snug text-black transition-colors duration-300 group-hover:text-[#43358F] lg:text-xl xl:text-[24px]"
                  >
                    {l.name}
                  </motion.h3>

                  <motion.span variants={lineDraw} className="mt-3 block h-px origin-left bg-black/10 lg:mt-4" />

                  <motion.p
                    variants={fadeUp}
                    className="mt-3 text-[13px] font-bold leading-snug text-[#43358F] lg:mt-4 lg:text-[15px]"
                  >
                    {l.session}
                  </motion.p>

                  <motion.p
                    variants={fadeUp}
                    className="mt-2 text-[9px] font-bold uppercase tracking-wider text-brand-orange lg:mt-3 lg:text-[11px]"
                  >
                    Area of interest
                  </motion.p>
                  <motion.p variants={fadeUp} className="mt-1 text-xs leading-snug text-black/80 lg:text-[14px]">
                    {l.area}
                  </motion.p>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>

        {/* View more */}
        {hasMore && (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 1 }}
            className="mt-8 flex justify-center lg:mt-10"
          >
            <button
              type="button"
              onClick={() => setCount((c) => c + STEP)}
              className="bg-[#F5C400] px-8 py-3 text-xs font-semibold uppercase tracking-wide text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E6B800] hover:shadow-[0_10px_24px_rgba(245,196,0,0.45)] lg:px-[34px] lg:py-[14px]"
            >
              View More
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
