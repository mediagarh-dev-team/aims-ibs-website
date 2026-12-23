"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";

const IMG = `${process.env.IMG_PATH}images/aims-experience/`;
const ITEMS = [
    {
        title: "An Ideal Learning Environment",
        points: [
            "Over 90+ expert faculty with strong research & corporate backgrounds",
            "World-class classroom infrastructure and collaborative spaces",
            "Co-curricular initiatives integrated with business and trade partners",
        ],
    },
    {
        title: "Mentored by Industry Legends", points: [
            "80% of faculty from leading industries across sectors",
            "Corporate Council offers one-on-one mentoring",
            "Guest faculty from IIMs, IITs, and top global universities",
            "International faculty exchange & modular teaching programs",
        ],
    },
    {
        title: "A Multicultural & Merit-Based Cohort", points: [
            "Students from 18+ Indian states with varied academic & work backgrounds",
            "Merit-based admission ensures quality intake",
            "Collaborative and inclusive peer learning",
        ],
    },
    {
        title: "Interactive, Practical & Insightful Pedagogy", points: [
            "Case studies, role plays, projects, and AV presentations",
            "Business news & emerging concept analysis sessions",
            "Real-world mentoring from managers & entrepreneurs",
            "Entrepreneurship Cell & start-up incubation support",
            "TEDx video analysis, cinema learning & research assignment",
        ],
    },
    {
        title: "Performance You Can Measure", points: [
            "Ongoing assessment through tests, assignments, and projects",
            "Final-year integrative capstone project",
            "Progress tracking aligned to industry skill gap expectations",
        ],
    },
    {
        title: "Career-Ready From Day One", points: [
            "Dedicated placement team with strong corporate ties",
            "Campus-to-Corporate Training (C2C), mock interviews & aptitude coaching",
            "Regular corporate lectures, company visits & industry connects",
            "Profile mapping for skill-based certification & job alignment",
        ],
    },
    {
        title: "Build Practical Confidence", points: [
            "Projects (individual & team) on real-time business scenarios",
            "Weekly news analysis, industry updates & case discussions",
            "Corporate Lecture Series: Domain insights from top leaders",
            "Business Simulation Workshops & Entrepreneurship Bootcamps",
        ],
    },
];

const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: "easeOut" },
    },
};

/* Icon.svg ke upar CSS se + / − */
function ToggleIcon({ open }) {
    const bar =
        "absolute left-1/2 top-1/2 h-[2px] w-3 -translate-x-1/2 -translate-y-1/2 bg-white transition-transform duration-300";

    return (
        <span aria-hidden="true" className="relative size-8 shrink-0 lg:size-10">
            <Image
                src={IMG + "Icon.svg"}
                alt=""
                fill
                unoptimized
                className="object-contain"
            />
            <span className={bar} />
            <span className={`${bar} ${open ? "rotate-0" : "rotate-90"}`} />
        </span>
    );
}

function AccordionItem({ id, title, points, open, onToggle }) {
    return (
        <motion.div variants={fadeUp} className="bg-[#FFFBEF]">
            <h3>
                <button
                    type="button"
                    id={`${id}-btn`}
                    aria-expanded={open}
                    aria-controls={`${id}-panel`}
                    onClick={onToggle}
                    className="flex min-h-[60px] w-full cursor-pointer items-center gap-3 px-4 py-3 text-left lg:gap-4 xl:min-h-[70px] xl:px-5"
                >
                    <ToggleIcon open={open} />
                    <span className="text-[14px] font-bold uppercase leading-snug text-brand-orange sm:text-[16px] 2xl:text-[18px]">
                        {title}
                    </span>
                </button>
            </h3>

            <div
                id={`${id}-panel`}
                role="region"
                aria-labelledby={`${id}-btn`}
                className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out ${open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                    }`}
            >
                <div className="overflow-hidden">
                    <ul className="space-y-3 pb-6 pl-[60px] pr-4 xl:pl-[76px]">
                        {points.map((point, i) => (
                            <li
                                key={i}
                                className="flex gap-3 text-[13px] leading-snug text-[#1B2B87] sm:text-[14px] 2xl:text-[15px]"
                            >
                                <span
                                    aria-hidden="true"
                                    className="mt-[0.4em] size-2 shrink-0 bg-brand-orange"
                                />
                                {point}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.div>
    );
}

export default function StudentBenefits() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <MotionConfig reducedMotion="user">
            <motion.section
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="overflow-hidden bg-[#FAC5C5] py-12 sm:py-16 lg:py-[100px]"
            >
                <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
                    {/* ── Left ── */}
                    <div className="min-w-0">
                        <motion.div variants={fadeUp} className="px-5 sm:px-8 lg:pl-[7.4vw] lg:pr-0">
                            <h2 className="text-[34px] font-bold leading-[1.2] text-[#222A80] sm:text-[44px] xl:text-[50px] 2xl:text-[60px]">
                                What&apos;s in <br />
                                for the students
                            </h2>
                            <p className="mt-4 max-w-[760px] text-[14px] leading-relaxed text-[#222A80] 2xl:text-[15px]">
                                Joining AIMS IBS is a formative experience for students. It
                                provides access to the best-in-class life experience at a
                                college in Bangalore.
                            </p>
                        </motion.div>

                        <div className="mt-6 flex items-center gap-10 px-5 sm:px-8 lg:pl-0 xl:gap-[50px]">
                            {/* Sirf desktop (lg+) */}
                            <motion.div
                                variants={fadeUp}
                                className="hidden w-[45%] max-w-[375px] shrink-0 lg:block"
                            >
                                <Image
                                    src={IMG + "Image-1.webp"}
                                    alt="Illustration of student life at AIMS IBS"
                                    width={375}
                                    height={510}
                                    unoptimized
                                    className="h-auto w-full"
                                />
                            </motion.div>

                            <motion.div variants={fadeUp}>
                                <Link
                                    href="#"
                                    className="group inline-flex items-center gap-3 whitespace-nowrap text-[15px] font-bold uppercase text-[#222A80] 2xl:text-[18px]"
                                >
                                    Learn more
                                    <Image
                                        src={IMG + "red-arrow.svg"}
                                        alt=""
                                        width={44}
                                        height={44}
                                        unoptimized
                                        className="size-10 transition-transform duration-500 group-hover:-rotate-20 group-hover:scale-110 2xl:size-11"
                                    />
                                </Link>
                            </motion.div>
                        </div>
                    </div>

                    {/* ── Right: accordion ── */}
                    <div className="min-w-0 space-y-3 px-5 sm:px-8 lg:pl-0 lg:pr-[7.2vw] xl:space-y-5">
                        {ITEMS.map((item, i) => (
                            <AccordionItem
                                key={item.title}
                                id={`benefit-${i}`}
                                {...item}
                                open={openIndex === i}
                                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                            />
                        ))}
                    </div>
                </div>
            </motion.section>
        </MotionConfig>
    );
}