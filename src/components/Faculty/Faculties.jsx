'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { fadeUp } from '@/_lib/motion';

/* ---------- JSON data ---------- */
// Photos are numbered by position in these lists: core-1.webp = first entry, and so on.
const CORE_FACULTY = [
  {
    name: 'Dr.Venkatesh Arakeri',
    qual: 'MBA, Ph.D (Management)',
    areas: 'Marketing, Strategic Management & Entrepreneurship, Pre-Placement Training',
    img: 'images/faculty/core-faculty-img-1.webp',
  },
  {
    name: 'Ms.Ambika Venkatesh',
    qual: 'MBA, M.Phil (Management), (PhD)',
    areas: 'HR & General Management, Industry Integrated Training',
    img: 'images/faculty/core-faculty-img-2.webp',
  },
  {
    name: 'Ms.Rekha Aswathanarayana',
    qual: 'MBA',
    areas: 'General Management ,Industry Integrated Training',
    img: 'images/faculty/core-faculty-img-3.webp',
  },
  {
    name: 'Dr. Ravichandra Reddy',
    qual: 'M.Com, MBA, Ph.D',
    areas: 'Accounting & Finance, Finance Interview Training',
    img: 'images/faculty/core-faculty-img-4.webp',
  },
  {
    name: 'Dr. A. R. Sainath',
    qual: 'M.Com, M.Phil, Ph.D',
    areas: 'Accounts, Finance, Economics & General Management',
    img: 'images/faculty/core-faculty-img-5.webp',
  },
  {
    name: 'Dr. C. Vasanthakumar',
    qual: 'BE (Mechanical), MBA, Ph.D',
    areas: 'OB, HRM & General Management',
    img: 'images/faculty/core-faculty-img-6.webp',
  },
  {
    name: 'Dr. M. Ambashankar',
    qual: 'Engineering from BITS (Pilani), MBA Gold Medalist (IIM JI)',
    areas: 'Entrepreneurship, Business Ethics & General Management',
    img: 'images/faculty/core-faculty-img-7.webp',
  },
  {
    name: 'Mr. Visweswara V. Rao',
    qual: 'M.Sc, M.Phil, Ph.D',
    areas: 'Statistics & Operations Research',
    img: 'images/faculty/core-faculty-img-8.webp',
  },
  {
    name: 'Mr. M. Rajiv',
    qual: 'B.E, MBA & Diploma in Export Import (IEM)',
    areas: 'Material Management, Marketing & Project Management',
    img: 'images/faculty/core-faculty-img-9.webp',
  },
  {
    name: 'Dr.Maria Priya P',
    qual: 'B.E (Information Technology), MBA (HR and Marketing), PhD',
    areas: 'Marketing , HRM and General Management',
    img: 'images/faculty/core-faculty-img-10.webp',
  },
  {
    name: 'Dr.Purendra Prasad',
    qual: 'MBA,PhD',
    areas: 'HRM, Business Communication & Managerial Skills',
    img: 'images/faculty/core-faculty-img-11.webp',
  },
  {
    name: 'Ms.Smita Kallur',
    qual: 'Mcom(International Business Operations), KSET, PGET (CPD UK ),(PhD)',
    areas: 'Managerial Skills, Indian Financial System & Financial Management',
    img: 'images/faculty/core-faculty-img-12.webp',
  },
  {
    name: 'Ms.Sonali Singh',
    qual: 'MBA(Marketing),MS( Health care management, Economics and Policy),PCC trained (ICF)',
    areas: 'Marketing,International Business and General Management',
    img: 'images/faculty/core-faculty-img-13.webp',
  },
  {
    name: 'Dr.Navrang Rathi',
    qual: 'M.Com, CS, LLB, NET (Commerce), PhD',
    areas: 'Digital Marketing, International Marketing, Business Law & Company Law',
    img: 'images/faculty/core-faculty-img-14.webp',
  },
  {
    name: 'Ms.Padmini Naviluru',
    qual: 'MCom(Accounting and Taxation), K SET, NET(Cleared for PhD)',
    areas: 'Finance, Accounts, Tax & Business Mathematics',
    img: 'images/faculty/core-faculty-img-15.webp',
  },
  {
    name: 'Ms.Ikona Das',
    qual: 'MCom(Finance), BEd, LLB',
    areas: 'Commerce, Law & General Management',
    img: 'images/faculty/core-faculty-img-16.webp',
  },
  {
    name: 'Mr.Rashmi S',
    qual: 'MCom(Accounting and taxation), MBA(Banking and Finance), PhD(Pursuing)',
    areas: 'Finance, and Accounting',
    img: 'images/faculty/core-faculty-img-17.webp',
  },
  {
    name: 'Mr.Mahesh.M',
    qual: 'MCom',
    areas: 'Finance and Accounting',
    img: 'images/faculty/core-faculty-img-18.webp',
  },
  {
    name: 'Mr.Rabindra Behera',
    qual: 'MCA',
    areas: 'Computer Applications and Programming',
    img: 'images/faculty/core-faculty-img-19.webp',
  },
  {
    name: 'Ms.M.Indumathi',
    qual: 'Msc (Computer Science), MPhil, B.Ed, PhD',
    areas: 'Computer Networks and Programming',
    img: 'images/faculty/core-faculty-img-20.webp',
  },
  {
    name: 'Ms.Shanthi Justin',
    qual: 'MCom, M.Sc(Information Technology and E-Commerce), B.Ed. (Commerce)',
    areas: 'Commerce & General Management',
    img: 'images/faculty/core-faculty-img-21.webp',
  },
  {
    name: 'Ms.Meghana. B.S',
    qual: 'M.A KANNADA',
    areas: 'Kannada Language & Literature',
    img: 'images/faculty/core-faculty-img-22.webp',
  },
  {
    name: 'Ms.Karthika. R',
    qual: 'M.A (English Language and Literature), M.Ed.',
    areas: 'English Language and Literature',
    img: 'images/faculty/core-faculty-img-23.webp',
  },
  {
    name: 'Dr. Manjunath Koliwad',
    qual: 'MBA, M.Com, PhD',
    areas: 'Marketing, HR & General Management',
    img: 'images/faculty/core-faculty-img-24.webp',
  },
  {
    name: 'Mr. Sreekanth D',
    qual: 'MBA (HR)',
    areas: 'HR & General Management',
    img: 'images/faculty/core-faculty-img-25.webp',
  },
  {
    name: 'Mr. Vittal B. R.',
    qual: 'MBA, PGDM (Marketing), LLB',
    areas: 'Marketing & Law',
    img: 'images/faculty/core-faculty-img-26.webp',
  },
  {
    name: 'Mr. Abhilash S',
    qual: 'M.Tech (Nanotechnology)',
    areas: 'Business Aptitude',
    img: 'images/faculty/core-faculty-img-27.webp',
  },
  {
    name: 'Mr. Vasanth Kumar A',
    qual: 'ICWA, M.Com',
    areas: 'Finance, Accounting, Taxation & Cost Accounting',
    img: 'images/faculty/core-faculty-img-28.webp',
  },
  {
    name: 'Mr. Rajshekhara N',
    qual: 'MA Kannada, M.Phil, UGC NET, B.Ed',
    areas: 'Kannada Language',
    img: 'images/faculty/core-faculty-img-29.webp',
  },
  {
    name: 'Dr.Manu G C',
    qual: 'MTech, MBA, PhD',
    areas: 'Marketing, Branding, Consumer behaviour, and Strategy',
    img: 'images/faculty/core-faculty-img-30.webp',
  },
  {
    name: 'Ms.Shalini Sharma',
    qual: 'M.Tech(Information Technology)',
    areas: 'Computer Applications and Programming',
    img: 'images/faculty/core-faculty-img-31.webp',
  },
  {
    name: 'Ms.Shwetha M',
    qual: 'MSc.(Maths), KSET',
    areas: 'Mathematics and Statistics',
    img: 'images/faculty/core-faculty-img-32.webp',
  },
  {
    name: 'Mr.Rahul Singh',
    qual: 'MMS(Finance)',
    areas: 'Advanced Excel',
    img: 'images/faculty/core-faculty-img-33.webp',
  },
  {
    name: 'Mr.Shabarish',
    qual: 'BCom(Finance)',
    areas: 'Data Analytics',
    img: 'images/faculty/core-faculty-img-34.webp',
  },
  {
    name: 'Ms.Nagasanthiya R S',
    qual: 'B.E(Electronics and Communication Engineering)',
    areas: 'Business Analytics and Data Visualisation',
    img: 'images/faculty/core-faculty-img-35.webp',
  },
  {
    name: 'Mr.Sujeet Kumar Jha',
    qual: 'PGDBA (HRM), M.Sc. (Applied Psychology)',
    areas: 'Communication and Interview Techniques, Pre Placement Training',
    img: 'images/faculty/core-faculty-img-36.webp',
  },
  {
    name: 'Mr.Manish Jha',
    qual: 'MBA(Marketing)',
    areas: 'Job Readiness, Assessment and Evaluation',
    img: 'images/faculty/core-faculty-img-37.webp',
  },
];

const INTERNATIONAL_INTRO =
  'At AIMS IBS, our international faculty bring global perspectives, diverse expertise, and decades of industry and academic experience. Their mentorship helps bridge the gap between global best practices and local impact, shaping students into leaders prepared for a borderless world.';

const INTERNATIONAL_FACULTY = [
  {
    name: 'Roy Lai',
    bio: 'For 20 years, Roy has been a principal consultant, head facilitator, executive coach and master trainer.',
    img: 'images/faculty/international-faculty-img-1.webp',
  },
  {
    name: 'Freddy Wee',
    bio: 'Freddy is an accomplished, charismatic, dynamic and versatile learner-driven training professional,',
    img: 'images/faculty/international-faculty-img-2.webp',
  },
  {
    name: 'John Ong',
    bio: 'John Ong holds a Diploma in Counseling psychology, BSc. in Psychology from the Edith Cowan University,',
    img: 'images/faculty/international-faculty-img-3.webp',
  },
  {
    name: 'Francis Tan',
    bio: 'Francis is the Principal Consultant and Director of First Touch Consulting Pte Ltd (2001),',
    img: 'images/faculty/international-faculty-img-4.webp',
  },
];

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
  'break-words text-xl font-medium leading-tight text-black transition-colors duration-300 group-hover:text-[#43358F] lg:text-[23px]';

function ShapeLayer() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[url('/images/faculty/faculty-shape.svg')] bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-110"
    />
  );
}

function CoreCard({ f, i }) {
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
            <motion.div variants={photoIn} className="absolute inset-0">
              <Image
                src={process.env.IMG_PATH + f.img}
                alt={f.name}
                fill
                sizes="220px"
                quality={100}
                unoptimized
                className="origin-bottom object-cover object-bottom transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </motion.div>
          </div>

          <div className="flex flex-1 flex-col px-4 pb-5 pt-3 lg:px-[10px]">
            <motion.h3 variants={fadeUp} className={nameCls}>
              {f.name}
            </motion.h3>
            <motion.p variants={fadeUp} className="mt-2 text-[14px] italic leading-snug text-[#212121] font-medium">
              {f.qual}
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
                <Image
                  src={process.env.IMG_PATH + f.img}
                  alt={f.name}
                  fill
                  sizes="190px"
                  quality={100}
                  unoptimized
                  className="object-cover"
                />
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

export default function Faculties() {
  const [active, setActive] = useState('core');
  const tab = TABS.find((t) => t.id === active);

  return (
    <section className="overflow-hidden bg-white py-12 lg:pb-[100px] lg:pt-[100px] border-t border-[#E6E1F7]">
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
                <span className="font-light">Meet Our </span>
                <span className="font-semibold italic">{tab.title}</span>
              </h2>
              {active === 'international' && (
                <p className="mx-auto mt-4 max-w-[1000px] text-sm leading-relaxed text-black/70 lg:mt-5 lg:text-base lg:leading-[1.8]">
                  {INTERNATIONAL_INTRO}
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
            ? CORE_FACULTY.map((f, i) => <CoreCard key={f.name} f={f} i={i} />)
            : INTERNATIONAL_FACULTY.map((f, i) => <InternationalCard key={f.name} f={f} i={i} />)}
        </ul>
      </div>
    </section>
  );
}
