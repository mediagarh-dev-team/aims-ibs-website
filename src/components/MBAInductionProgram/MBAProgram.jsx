"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";

const BATCHES = [
    {
        title: "Big Welcome, Beyond Hello",
        description:
            "23 Sep · Break the ice and connect",
        img: "images/mba-induction-program/Photo1.webp"
    },
    {
        title: "All About U Factor",
        description:
            "24 Sep · Preeja Sridhar · The Mirror Test",
        img: "images/mba-induction-program/Photo2.webp"
    },
    {
        title: "Takkar – Teams and Tussle",
        description:
            "Takkar – Teams and Tussle",
        img: "images/mba-induction-program/Photo3.webp"
    },
    {
        title: "Reflection",
        description:
            "26 Sep · Dr. Sainath · Learnings from Days 1–4",
        img: "images/mba-induction-program/Photo4.webp"
    },
    {
        title: "Corporate Gateway",
        description:
            "28 Sep · Ms. Geetanjali Sharma · CEO lifestyle and the VUCA world",
        img: "images/mba-induction-program/Photo5.webp"
    },
    {
        title: "Wonder Coin ",
        description:
            "29 Sep · Turn ₹100 into more with creativity and marketing",
        img: "images/mba-induction-program/Photo6.webp"
    },
    {
        title: "UDAAN: Energize Your Wings",
        description:
            "30 Sep · Mr. Sujith · Attitude and mindset for work life",
        img: "images/mba-induction-program/Photo7.webp"
    },
    {
        title: "From MBA Student to Business Professional",
        description:
            "1 Oct · Mr. Rahul Singh",
        img: "images/mba-induction-program/Photo8.webp"
    },
    {
        title: "Group activity",
        description:
            "2 Oct",
        img: "images/mba-induction-program/Photo9.webp"
    },
    {
        title: "Catalyst",
        description:
            "5 Oct · Celebrating Creativity, Innovation and Ideation",
        img: "images/mba-induction-program/Photo10.webp"
    },
    {
        title: "Invictus Power Play",
        description:
            "6 Oct · Final Showdown",
        img: "images/mba-induction-program/Photo11.webp"
    },
    {
        title: "Digital Identity",
        description:
            "7 Oct · Ms. Suma Anne Gowda",
        img: "images/mba-induction-program/Photo12.webp"
    },
    {
        title: "Mythology to Management",
        description:
            "8 Oct · Ms. Soumya Narayan",
        img: "images/mba-induction-program/Photo13.webp"
    },
    {
        title: "Goal Setting – Focus",
        description:
            "9 Oct · Dr. Yogananthan",
        img: "images/mba-induction-program/Photo14.webp"
    },
    {
        title: "Mega Treasure Hunt",
        description:
            "12 Oct",
        img: "images/mba-induction-program/Photo15.webp"
    },
    {
        title: "Talent Show",
        description:
            "13 Oct",
        img: "images/mba-induction-program/Photo16.webp"
    },
    {
        title: "Garba Night & 12 Hours Marathon",
        description:
            "14 Oct",
        img: "images/mba-induction-program/Photo17.webp"
    },
    {
        title: "Physical Fitness Activity",
        description:
            "15 Oct",
        img: "images/mba-induction-program/Photo18.webp"
    },
    {
        title: "Imprint Time with Alumni",
        description:
            "16 Oct",
        img: "images/mba-induction-program/Photo19.webp"
    },
    {
        title: "Week 4 Reflections",
        description:
            "17 Oct",
        img: "images/mba-induction-program/Photo20.webp"
    },
    {
        title: "Biz Eyes – Malls Visit",
        description:
            "19 Oct",
        img: "images/mba-induction-program/Photo21.webp"
    },
    {
        title: "Book Review – Author Wisdom",
        description:
            "20 Oct",
        img: "images/mba-induction-program/Photo22.webp"
    },
    {
        title: "WOW Event – AIKYAM",
        description:
            "22 Oct",
        img: "images/mba-induction-program/Photo23.webp"
    },
    {
        title: "Spartans Event",
        description:
            "23 Oct",
        img: "images/mba-induction-program/Photo24.webp"
    },
    {
        title: "Reflections",
        description:
            "24 Oct",
        img: "images/mba-induction-program/Photo25.webp"
    },
];

const CARD_BGS = [
    "images/batches/Container.webp",
    "images/batches/Container-1.webp",
];

/* Desktop column count — used only for the left→right stagger inside a row */
const COLS = 3;

/* ─────────────────────────────────────────────
   Motion
───────────────────────────────────────────── */
const ease = [0.22, 1, 0.36, 1];

/* Each card reveals on its own as it enters the viewport */
const CARD_VIEWPORT = { once: true, amount: 0.2 };

/* Heading block */
const gridVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

/* Card (parent) — controls the stagger of everything inside it */
const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: (col = 0) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease,
            delay: col * 0.1, // left → right inside a row
            delayChildren: col * 0.1 + 0.2,
            staggerChildren: 0.12, // bg → photo → year → title → description
        },
    }),
};

const cardHover = {
    y: -8,
    transition: { duration: 0.35, ease },
};

/* Card background settles in (zoom-out) */
const bgVariants = {
    hidden: { scale: 1.15 },
    visible: { scale: 1, transition: { duration: 1.2, ease } },
};

/* Photo is revealed top → bottom */
const photoRevealVariants = {
    hidden: { clipPath: "inset(0 0 100% 0)" },
    visible: {
        clipPath: "inset(0 0 0% 0)",
        transition: { duration: 0.8, ease },
    },
};

/* Text lines inside card */
const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

/* Decorative corner squares */
const squareVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.45, ease: "backOut", delay: 0.3 },
    },
};

/* ─────────────────────────────────────────────
   Batch Card
───────────────────────────────────────────── */
function BatchCard({ batch, index }) {
    const { year, title, description, img } = batch;
    const bg = CARD_BGS[index % CARD_BGS.length];

    return (
        <motion.article
            variants={cardVariants}
            custom={index % COLS}
            initial="hidden"
            whileInView="visible"
            viewport={CARD_VIEWPORT}
            whileHover={cardHover}
            className="group relative flex h-full flex-col overflow-hidden shadow-[0_4px_6px_-2px_rgba(66,77,87,0.10),0_12px_16px_-4px_rgba(66,77,87,0.15)]"
        >
            {/* Card background image */}
            <motion.div variants={bgVariants} className="absolute inset-0">
                <Image
                    src={process.env.IMG_PATH + bg}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center"
                    unoptimized
                    aria-hidden="true"
                />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 flex flex-1 flex-col gap-[20px] md:gap-[30px] p-8 lg:p-[40px]">
                {/* Batch photo */}
                <motion.div
                    variants={photoRevealVariants}
                    className="relative aspect-[159/91] w-full overflow-hidden bg-white"
                >
                    <motion.div
                        className="absolute inset-0"
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.6, ease }}
                    >
                        <Image
                            src={process.env.IMG_PATH + img}
                            alt={`${title} - Batch of ${year}`}
                            fill
                            sizes="(min-width: 1024px) 20vw, (min-width: 640px) 40vw, 90vw"
                            className="object-cover object-center"
                            unoptimized
                        />
                    </motion.div>
                </motion.div>
                <div>
                    <motion.h3
                        variants={textVariants}
                        className="mt-2 text-[20px] font-medium leading-snug text-white md:text-[24px]"
                    >
                        {title}
                    </motion.h3>
                    <motion.p
                        variants={textVariants}
                        className="mt-1 text-[14px] text-white md:text-[16px] font-light"
                    >
                        {description}
                    </motion.p>
                </div>
            </div>
        </motion.article>
    );
}

/* ─────────────────────────────────────────────
   Main Component
───────────────────────────────────────────── */
export default function MBAProgram() {
    return (
        // reducedMotion="user" → animations are skipped for users who prefer reduced motion
        <MotionConfig reducedMotion="user">
            <section className="relative w-full overflow-hidden bg-white">
                <span className="absolute bottom-0 right-0 h-6 w-6 bg-[#F26BB5] sm:h-8 sm:w-8" />
                <div className="custom-container py-12 lg:py-16 xl:py-20">
                    {/* Heading + intro */}
                    <motion.div
                        variants={gridVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        className="mb-8 lg:mb-10"
                    >
                        <motion.h2
                            variants={fadeUp}
                            className="text-[30px] leading-tight text-black lg:text-[34px] xl:text-[48px]"
                        >
                            MBA Induction  <span className="font-bold italic">Program</span>
                        </motion.h2>
                    </motion.div>

                    {/* Cards grid — plain div, every card animates on its own scroll trigger */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {BATCHES.map((batch, i) => (
                            <BatchCard key={i} batch={batch} index={i} />
                        ))}
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
