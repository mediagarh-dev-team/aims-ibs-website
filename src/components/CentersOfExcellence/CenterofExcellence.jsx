"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fadeLeft, fadeUp, stagger, viewport } from "@/_lib/motion";

const ease = "easeOut";

const sectionStagger = stagger(0.2);
const textStagger = stagger(0.15);

const CENTRES = [
  {
    tab: "Career Design & Industry Synergy",
    title: "Centre for Career Design and Industry Synergy",
    summary:
      "Bridges academics and careers through curated placement training, industry mentorship, corporate immersion programs, and hands-on live projects aligned with evolving market needs.",
    activity:
      "The centre designs structured career roadmaps, conducts mock interviews, aptitude training, and collaborates with recruiters to ensure students are industry-ready from day one.",
    focus: [
      "Placement training",
      "Industry mentorship",
      "Corporate immersion",
      "Live projects",
    ],
  },
  {
    tab: "Innovation, Startups & Entrepreneurial Leadership",
    title: "Centre for Innovation, Startups and Entrepreneurial Leadership",
    summary:
      "Transforms ideas into scalable ventures by offering incubation support, organizing pitch days, connecting students to investors and mentors, and fostering a strong entrepreneurial mindset.",
    activity:
      "Regular workshops, hackathons, startup bootcamps, and networking events are held to foster an entrepreneurial culture among students.",
    focus: [
      "Incubation support",
      "Pitch days",
      "Investors & mentors",
      "Hackathons",
    ],
  },
  {
    tab: "Global Engagement",
    title: "Centre for Global Engagement",
    summary:
      "Facilitates international exposure through student exchange programs, global academic collaborations, international faculty engagements, and a global mentoring ecosystem.",
    activity:
      "It promotes multicultural learning, international certifications, and immersive programs with partner universities to build global business perspectives.",
    focus: [
      "Student exchange",
      "Global collaborations",
      "International faculty",
      "Global mentoring",
    ],
  },
  {
    tab: "Financial Intelligence",
    title: "Centre for Financial Intelligence",
    summary:
      "Equips students with cutting-edge financial skills using tools like Bloomberg Terminal, Python, Tableau, and NSE modules, integrating real-time market insights with data-driven analysis.",
    activity:
      "Students are encouraged to participate in trading simulations, budgeting challenges, and financial modeling workshops to build domain-specific expertise.",
    focus: [
      "Bloomberg Terminal",
      "Python",
      "Tableau",
      "NSE modules",
    ],
  },
  {
    tab: "Business Analytics",
    title: "Centre for Business Analytics",
    summary:
      "Develops data-savvy professionals proficient in analytics platforms such as Power BI, R, Python, and SQL, enabling business insights through predictive modeling and decision science.",
    activity:
      "Capstone projects, data storytelling sessions, and case competitions empower students to translate data into actionable business strategies.",
    focus: [
      "Power BI",
      "R",
      "Python",
      "SQL",
    ],
  },
  {
    tab: "Digital Transformation & Enterprise Technologies",
    title: "Centre for Digital Transformation and Enterprise Technologies",
    summary:
      "Prepares students for the digital era through training in ERP systems (SAP, Oracle), AI applications, Learning Management Systems, and digital transformation strategies for enterprises.",
    activity:
      "The centre promotes hands-on learning through certification programs, collaborative labs, and consulting-style projects using enterprise tech platforms.",
    focus: [
      "SAP",
      "Oracle",
      "AI applications",
      "Learning Management Systems",
    ],
  },
  {
    tab: "Strategic Thinking & Case-Based Pedagogy",
    title: "Centre for Strategic Thinking and Case-Based Pedagogy",
    summary:
      "Promotes critical thinking and decision-making skills through global case studies (Harvard, Ivey), immersive simulations, and boardroom-style discussions, fostering real-world readiness.",
    activity:
      "Students engage in leadership labs, strategy games, and real-time problem-solving exercises under the guidance of experienced faculty and industry experts.",
    focus: [
      "Harvard & Ivey cases",
      "Simulations",
      "Boardroom discussions",
      "Leadership labs",
    ],
  },
  {
    tab: "Social Innovation & Well-being",
    title: "Centre for Social Innovation and Well-being",
    summary:
      "Champions socially responsible leadership by integrating emotional intelligence, CSR, community development initiatives, sustainability goals, and comprehensive student well-being programs.",
    activity:
      "Initiatives include mental wellness campaigns, NGO partnerships, volunteer projects, and value-driven leadership workshops.",
    focus: [
      "Emotional intelligence",
      "CSR",
      "Community development",
      "Student well-being",
    ],
  },
  {
    tab: "Alumni Leadership",
    title: "Centre for Alumni Leadership",
    summary:
      "Strengthens alumni engagement through leadership forums, mentorship initiatives, career connect programs, and lifelong learning opportunities, building a vibrant alumni-driven community.",
    activity:
      "The centre facilitates knowledge exchange, industry networking, alumni talks, and legacy-building efforts that contribute to institutional growth.",
    focus: ["Leadership forums", "Mentorship", "Career connect", "Lifelong learning"],
  },
];

const pad = (number) => String(number).padStart(2, "0");

// Tab badalne par content ki animation (direction ke hisaab se)
const panelContent = {
  hidden: (direction) => ({ opacity: 0, x: direction * 32 }),
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease, staggerChildren: 0.06 },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction * -32,
    transition: { duration: 0.2, ease },
  }),
};
const boxesRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};
const panelItem = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease } },
};

export default function CenterofExcellence() {
  const [[active, direction], setState] = useState([0, 1]);
  const listRef = useRef(null);
  const tabRefs = useRef([]);
  const centre = CENTRES[active];
  const isFirst = active === 0;
  const isLast = active === CENTRES.length - 1;

  const goTo = (index) => {
    if (index < 0 || index >= CENTRES.length || index === active) return;
    setState([index, index > active ? 1 : -1]);
  };

  // Mobile/tablet par active tab ko scroll karke saamne lana
  useEffect(() => {
    const list = listRef.current;
    const tab = tabRefs.current[active];
    if (!list || !tab) return;
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  // Keyboard se tab change (arrow keys, Home, End)
  const handleKeyDown = (event) => {
    const last = CENTRES.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (next === undefined) return;
    event.preventDefault();
    goTo(next);
    tabRefs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <motion.section
      variants={sectionStagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-[96px]"
    >
      {/* Top-Right Purple Corner Shape */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="pointer-events-none absolute right-0 top-0 h-[70px] w-[70px] bg-[url('/images/about-us/Group158.webp')] bg-contain bg-right-top bg-no-repeat md:h-[100px] md:w-[100px]"
      />
      <motion.div
        aria-hidden="true"
        variants={boxesRight}
        className="pointer-events-none hidden md:block absolute right-4 top-4 h-5 w-11 bg-[url('/images/about-us/bg-shap-1.webp')] bg-contain bg-right bg-no-repeat md:right-8 md:h-7 md:w-16 2xl:top-[71px] 2xl:h-9 2xl:w-21 md:right-[8%]"
      />
      <div className="custom-container relative">
        {/* Heading */}
        <motion.div variants={textStagger} className="relative">
          <motion.h2
            variants={fadeUp}
            className="text-[28px] font-normal leading-[1.18] tracking-tight text-black sm:text-[34px] lg:text-[42px] xl:text-[48px]"
          >
            Centres of Excellence at{" "}
            <span className="font-bold italic text-slate-950">AIMS IBS</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-2 text-sm leading-relaxed text-slate-600 sm:mt-3 lg:text-[15px]"
          >
            Nine specialized centres driving innovation, industry synergy,
            global exposure, and holistic student development at AIMS IBS.
          </motion.p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-8 grid grid-cols-1 gap-4 lg:mt-12 lg:grid-cols-[minmax(280px,28%)_1fr] lg:gap-5"
        >
          {/* Left: Tabs (mobile par horizontal scroll) */}
          <div
            ref={listRef}
            role="tablist"
            aria-label="Centres of Excellence"
            onKeyDown={handleKeyDown}
            className="relative flex min-w-0 gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] lg:flex-col lg:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {CENTRES.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.tab}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`centre-tab-${index}`}
                  aria-selected={selected}
                  aria-controls="centre-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => goTo(index)}
                  className={`relative flex w-[230px] shrink-0 cursor-pointer items-center border px-4 py-3 text-left transition-colors duration-300 lg:w-full lg:flex-1 ${selected
                    ? "border-[#43328F] text-white"
                    : "border-slate-200 bg-white text-slate-900 hover:border-[#43328F] hover:bg-[#F5F3FD]"
                    }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="centre-active-tab"
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#43328F]"
                      transition={{ duration: 0.3, ease }}
                    />
                  )}
                  <span className="relative flex items-center gap-3">
                    <span
                      className={`text-[14px] font-semibold ${selected ? "text-white" : "text-[#F04B1D]"}`}
                    >
                      {pad(index + 1)}
                    </span>
                    <span className="text-[14px] font-medium leading-snug sm:text-[16px]">
                      {item.tab}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active Tab Content */}
          <div
            id="centre-panel"
            role="tabpanel"
            aria-labelledby={`centre-tab-${active}`}
            className="min-w-0 overflow-hidden bg-[#F5F3FB] p-5 lg:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <p
                aria-live="polite"
                className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F04B1D]"
              >
                Centre {pad(active + 1)} / {pad(CENTRES.length)}
              </p>

              <div className="flex gap-1.5">
                {[
                  {
                    label: "Previous centre",
                    icon: "←",
                    step: -1,
                    disabled: isFirst,
                  },
                  {
                    label: "Next centre",
                    icon: "→",
                    step: 1,
                    disabled: isLast,
                  },
                ].map(({ label, icon, step, disabled }) => (
                  <motion.button
                    key={label}
                    type="button"
                    aria-label={label}
                    disabled={disabled}
                    onClick={() => goTo(active + step)}
                    whileTap={disabled ? undefined : { scale: 0.9 }}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[#43328F] text-white transition-colors duration-300 hover:bg-[#33266F] disabled:cursor-not-allowed disabled:border disabled:border-slate-200 disabled:bg-white disabled:text-slate-400"
                  >
                    <span aria-hidden="true">{icon}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                variants={panelContent}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.h3
                  variants={panelItem}
                  className="mt-3 mt-md-4 text-[22px] font-medium leading-tight text-slate-900 sm:text-[28px] xl:text-[32px]"
                >
                  {centre.title}
                </motion.h3>
                <motion.p
                  variants={panelItem}
                  className="mt-3 mt-md-4 leading-relaxed text-[#212121] text-[16px] lg:text-[18px]"
                >
                  {centre.summary}
                </motion.p>

                <motion.div
                  variants={panelItem}
                  className="mt-6 border-t border-[#DCD6F5] pt-5"
                >
                  <h4 className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#43358F]">
                    What happens at the centre
                  </h4>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#424242]">
                    {centre.activity}
                  </p>
                </motion.div>

                <motion.div variants={panelItem} className="mt-5">
                  <h4 className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#43358F]">
                    Key focus
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2.5">
                    {centre.focus.map((point) => (
                      <li
                        key={point}
                        className="border border-[#E6E1F7] bg-white px-3 py-2 text-[14px] text-[#212121] font-medium"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
