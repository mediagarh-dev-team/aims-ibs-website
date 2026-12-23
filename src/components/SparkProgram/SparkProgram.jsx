"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

/* ─────────────────────────────────────────────
   SPARK Tab definitions
───────────────────────────────────────────── */
const SPARK_TABS = [
  {
    id: "skills",
    letter: "S",
    label: "Skills",
    sub: "Additional Certificates",
  },
  {
    id: "practical",
    letter: "P",
    label: "Practical Exposure",
    sub: "Industry / Practical Exposure",
  },
  {
    id: "attitude",
    letter: "A",
    label: "Attitude & Personality",
    sub: "Campus 2 Corporate",
  },
  {
    id: "recreation",
    letter: "R",
    label: "Recreation",
    sub: "For Overall Development",
  },
  { id: "knowledge", letter: "K", label: "Knowledge", sub: "" },
];

/* ─────────────────────────────────────────────
   Content data
───────────────────────────────────────────── */
const SKILLS_PROGRAMS = [
  {
    id: "bba",
    label: "BBA",
    img: "images/spark-program/Photoplaceholder.webp",
    items: [
      "MS Office",
      "Advanced Excel",
      "Digital Marketing",
      "Stock Market",
      "Investment Banking",
      "Analytics",
      "Artificial Intelligence (AI)",
      "Machine Learning (ML)",
    ],
    highlight: "Placement Training",
  },
  {
    id: "bcom",
    label: "B.Com",
    img: "images/spark-program/Photoplaceholder-1.webp",
    items: [
      "MS Office",
      "Advanced Excel",
      "Tally",
      "Digital Marketing",
      "Stock Market",
      "Investment Banking",
      "Analytics",
    ],
    highlight: "Placement Training",
  },
  {
    id: "bca",
    label: "BCA",
    img: "images/spark-program/Photoplaceholder-2.webp",
    items: [
      "MS Office",
      "Advanced Excel",
      "Digital Marketing",
      "Analytics",
      "Artificial Intelligence (AI)",
      "Machine Learning (ML)",
      "Cyber Security",
      "Cloud Computing",
    ],
    highlight: "Placement Training",
  },
];

const PRACTICAL_ITEMS = [
  "Live Projects",
  "Internships",
  "Case Study Sessions",
  "Industrial Visits",
  "Industry Experts Sessions",
  "Corporate Connect Series",
  "Research Papers",
  "Life Skills Programs",
  "Business Presentation",
];

const ATTITUDE_ITEMS = [
  "Persona Coaching",
  "Communication Skills",
  "Confidence Building",
  "Presentation Skills",
  "Body Language",
  "Corporate Etiquette",
  "Winning Attitude",
  "Time & Priority Management",
  "Resume Preparation",
  "Training to Face Interviews",
  "Mock Interviews",
  "Group Discussion Skills",
  "Aptitude Training",
  "Emotional & Mental Health",
  "Stress Management",
];

const MEGA_EVENTS = [
  "Entrepreneurship Week",
  "Exhibition Day",
  "Presentation Week",
  "Cultural Day",
  "Inauguration Day",
  "Sports Day",
  "Freshers' Day",
  "Farewell & Graduation Day",
  "Inter-college Fests",
  "Events for Social Causes",
];

const RECREATION_CARDS = [
  {
    title: "Outstation Events",
    items: [
      "Adventure Learning Outbound Program",
      "Outstation Experiential Learning Trip",
    ],
  },
  {
    title: "Induction Program",
    items: ["PARAKH - 3 Weeks Induction Program"],
  },
  {
    title: "International Trip",
    items: ["International Study Trip Open to Eligible Students"],
  },
];

const KNOWLEDGE_ITEMS = [
  "University Syllabus",
  "Awareness Workshops",
  "Subject Enrichment Activities",
  "Current Affairs Discussions",
  "Panel Discussions",
  "Concept Review Sessions",
];

/* ─────────────────────────────────────────────
   Motion variants
───────────────────────────────────────────── */
const sectionVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const stairVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay: 0.1 + i * 0.08 },
  }),
};

const contentVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, x: -12, transition: { duration: 0.22, ease: "easeIn" } },
};

const pointVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut", delay: 0.05 + i * 0.04 },
  }),
};

/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */
function LetterBadge({ letter }) {
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center bg-brand-orange text-[15px] font-bold text-white">
      {letter}
    </span>
  );
}

const headingCls =
  "mt-4 mb-6 text-[28px] font-normal leading-[1.18] tracking-tight text-white sm:text-[34px] lg:text-[42px]";

/* ─────────────────────────────────────────────
   Right-panel content
───────────────────────────────────────────── */
function SkillsContent() {
  return (
    <div>
      <LetterBadge letter="S" />
      <h3 className={headingCls}>
        Skills:{" "}
        <span className="font-bold italic">Additional Certificates</span>
      </h3>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {SKILLS_PROGRAMS.map((prog) => (
          <div
            key={prog.id}
            className="border border-white/70 bg-[#F6F4FD] p-1.5"
          >
            <div className="relative aspect-[10/7] w-full overflow-hidden">
              <Image
                src={process.env.IMG_PATH + prog.img}
                alt={prog.label}
                fill
                sizes="(min-width:1024px) 20vw,(min-width:640px) 33vw,90vw"
                className="object-cover object-center"
                quality={100}
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <span className="absolute bottom-2 left-2.5 text-[28px] sm:text-[34px] lg:text-[42px] font-bold leading-none text-white">
                {prog.label}
              </span>
            </div>
            <ul className="space-y-1.5 px-1 pb-2 pt-3">
              {prog.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[14px] text-[#424242]"
                >
                  <span className="size-1.5 shrink-0 bg-brand-orange" />
                  {item}
                </li>
              ))}
              <li className="flex items-center gap-2 pt-0.5 text-[14px] font-bold text-brand-purple">
                <span className="size-1.5 shrink-0 bg-brand-purple" />
                {prog.highlight}
              </li>
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Shared layout for Practical / Attitude / Knowledge (pointer cards) */
function PointsContent({ first, rest, sub, items, letter }) {
  return (
    <div>
      <LetterBadge letter={letter} />
      <h3 className="mt-4 text-[28px] font-normal leading-[1.18] tracking-tight text-white sm:text-[34px] lg:text-[42px]">
        <span className="font-bold italic">{first}</span>
        {rest ? <> {rest}</> : null}
      </h3>

      {sub && (
        <p className="mt-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white sm:text-[12px]">
          <span
            aria-hidden="true"
            className="h-[3px] w-7 shrink-0 bg-brand-orange"
          />
          {sub}
        </p>
      )}

      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-8 lg:grid-cols-3 lg:gap-5">
        {items.map((item, i) => (
          <motion.li
            key={item}
            custom={i}
            variants={pointVariants}
            className="h-full"
          >
            {/* hover on the inner div so it does not clash with framer-motion's transform */}
            <div className="group flex h-full min-h-[64px] items-center border border-white/70 bg-[#F6F4FD] px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.25)] lg:min-h-[84px] lg:px-6">
              <div className="flex items-stretch gap-3">
                <span
                  aria-hidden="true"
                  className={`w-[3px] shrink-0 transition-all duration-300 group-hover:w-[5px] ${i % 2 === 0 ? "bg-brand-orange" : "bg-brand-purple"
                    }`}
                />
                <span className="text-[15px] font-semibold leading-snug text-[#1b1b1f] lg:text-[16px]">
                  {item}
                </span>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function PracticalContent() {
  return (
    <PointsContent
      letter="P"
      first="Practical"
      rest="Exposure"
      sub="Industry / Practical Exposure"
      items={PRACTICAL_ITEMS}
    />
  );
}

function AttitudeContent() {
  return (
    <PointsContent
      letter="A"
      first="Attitude"
      rest="& Personality"
      sub="Campus 2 Corporate Placement Preparation Program"
      items={ATTITUDE_ITEMS}
    />
  );
}

function RecreationContent() {
  return (
    <div>
      <LetterBadge letter="R" />
      <h3 className={headingCls}>
        Recreation for{" "}
        <span className="font-bold italic">Overall Development</span>
      </h3>

      {/* Mega events box */}
      <div className="bg-gradient-to-br from-[#7A56E3] to-[#3F3387] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.18)] sm:p-6 lg:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white lg:text-[12px]">
          Mega Events
        </p>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {MEGA_EVENTS.map((item, i) => (
            <motion.li
              key={item}
              custom={i}
              variants={pointVariants}
              className="max-w-full"
            >
              <span className="flex items-center gap-2.5 border border-white/30 bg-white/15 px-3.5 py-2 text-[13px] leading-snug text-white transition-colors duration-300 hover:bg-white/30 lg:px-4 lg:py-2.5 lg:text-[12px]">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 bg-[#FF8A63]"
                />
                {item}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Three info cards */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-6 lg:gap-6">
        {RECREATION_CARDS.map((card, i) => (
          <motion.div
            key={card.title}
            custom={MEGA_EVENTS.length + i}
            variants={pointVariants}
            className="h-full"
          >
            {/* hover on the inner div so it does not clash with framer-motion's transform */}
            <div className="h-full border border-white/70 bg-[#F6F4FD] p-4 lg:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.25)] ">
              <h4 className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand-orange">
                {card.title}
              </h4>
              <ul className="mt-5 space-y-4">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="text-[15px] font-medium leading-snug text-[#1b1b1f] lg:text-[16px]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function KnowledgeContent() {
  return <PointsContent letter="K" first="Knowledge" items={KNOWLEDGE_ITEMS} />;
}

const CONTENT_MAP = {
  skills: <SkillsContent />,
  practical: <PracticalContent />,
  attitude: <AttitudeContent />,
  recreation: <RecreationContent />,
  knowledge: <KnowledgeContent />,
};

/* ─────────────────────────────────────────────
   Pyramid step
   Centered steps, each wider than the one above
   (Skills narrowest -> Knowledge full width)
───────────────────────────────────────────── */
const STEP_WIDTH = ["64%", "72%", "82%", "91%", "100%"];

function StairStep({ tab, index, isActive, onActivate }) {
  return (
    <motion.button
      type="button"
      custom={index}
      variants={stairVariants}
      onClick={() => onActivate(tab.id)}
      onMouseEnter={() => onActivate(tab.id)}
      style={{ width: STEP_WIDTH[index] }}
      aria-pressed={isActive}
      className={`relative mx-auto flex h-[65px] cursor-pointer items-center overflow-hidden px-5 text-left transition-all duration-300 lg:h-[100px] lg:px-6 ${isActive
        ? "bg-brand-orange shadow-[0_8px_22px_rgba(240,75,29,0.4)]"
        : "bg-[linear-gradient(135deg,#FFF_0%,#DDD6F5_70.71%)]"
        }`}
    >
      <div className="relative z-10 flex min-w-0 flex-col">
        <span
          className={`truncate text-[18px] font-bold leading-tight sm:text-[20px] lg:text-[24px] ${isActive ? "text-white" : "text-brand-purple"
            }`}
        >
          {tab.label}
        </span>
        {tab.sub && (
          <span
            className={`mt-0.5 truncate text-[11px] font-medium leading-tight sm:text-[13px] ${isActive ? "text-white" : "text-brand-orange"
              }`}
          >
            {tab.sub}
          </span>
        )}
      </div>

      {/* Big letter: S P A R K run down the right edge */}
      <span
        aria-hidden="true"
        className={`absolute right-3 select-none text-[60px] sm:text-[80px] font-black leading-none transition-colors duration-300 lg:right-4 -bottom-7 lg:text-[120px] ${isActive ? "text-white/25" : "text-[#D3CCEE]"
          }`}
      >
        {tab.letter}
      </span>
    </motion.button>
  );
}

/* ─────────────────────────────────────────────
   Mobile / tablet tabs (below lg): simple scrollable tab bar
───────────────────────────────────────────── */
function MobileTabs({ active, onActivate }) {
  const barRef = useRef(null);
  const btnRefs = useRef({});

  // keep the active tab centered inside the bar (scrolls only the bar, not the page)
  useEffect(() => {
    const bar = barRef.current;
    const btn = btnRefs.current[active];
    if (!bar || !btn) return;
    bar.scrollTo({
      left: btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <div
      ref={barRef}
      role="tablist"
      aria-label="SPARK Program"
      className="relative flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {SPARK_TABS.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              btnRefs.current[tab.id] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onActivate(tab.id)}
            className={`shrink-0 whitespace-nowrap px-4 py-2.5 text-[14px] font-semibold transition-colors duration-300 sm:px-5 sm:text-[15px] ${isActive
              ? "bg-brand-orange text-white shadow-[0_8px_22px_rgba(240,75,29,0.4)]"
              : "bg-[linear-gradient(135deg,#FFF_0%,#DDD6F5_70.71%)] text-brand-purple"
              }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main Component
───────────────────────────────────────────── */
export default function SparkProgram() {
  const [active, setActive] = useState("skills");

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="relative overflow-hidden bg-brand-purple py-14 sm:py-16 lg:py-20"
    >
      <motion.div
        aria-hidden="true"
        variants={{
          hidden: { opacity: 0, x: 40, y: -40 },
          visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" },
          },
        }}
        className="pointer-events-none absolute right-0 top-0 h-[50px] w-[55px] md:h-[65px] md:w-[72px] lg:h-[82px] lg:w-[90px]"
      >
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-full origin-top-right bg-[url('/images/spark-program/purple-top-right.webp')] bg-contain bg-right-top bg-no-repeat"
        />
      </motion.div>
      <div className="custom-container relative z-10">
        <motion.h2
          variants={fadeUp}
          className="mb-8 sm:mb-12 text-center text-[28px] font-light text-white sm:text-[32px] lg:mb-16 lg:text-[48px]"
        >
          SPARK <span className="font-bold italic">Program</span>
        </motion.h2>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-14 xl:gap-16">
          {/* ── Mobile / tablet: simple tabs ── */}
          <motion.div variants={fadeUp} className="lg:hidden">
            <MobileTabs active={active} onActivate={setActive} />
          </motion.div>

          {/* ── Desktop: Pyramid ── */}
          <div className="hidden shrink-0 lg:mt-5 lg:block lg:w-[320px] xl:w-[420px]">
            <div className="flex flex-col gap-1">
              {SPARK_TABS.map((tab, i) => (
                <StairStep
                  key={tab.id}
                  tab={tab}
                  index={i}
                  isActive={active === tab.id}
                  onActivate={setActive}
                />
              ))}
            </div>
          </div>

          {/* ── RIGHT: Content (directly on purple, no white panel) ── */}
          <motion.div variants={fadeUp} className="min-w-0 flex-1">
            <div className="lg:min-h-[660px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  variants={contentVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {CONTENT_MAP[active]}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
