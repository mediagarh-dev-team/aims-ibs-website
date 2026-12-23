"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";


/* Apne actual file names yahan daalein */
const CAMERA = process.env.IMG_PATH + "images/aims-experience/Image-2.webp";
const DISCO = process.env.IMG_PATH + "images/aims-experience/Image-3.webp";
const PINK_BG = process.env.IMG_PATH + "images/aims-experience/Container-2.webp";
const POINTER = process.env.IMG_PATH + "images/aims-experience/Icon.svg";
const EXPLORE_URL = "#";

/* Order: desktop par left, right, left, right... */
const CLUBS = [
    "IIC – The Entrepreneurship Club",
    "Marketing & Logistics Club",
    "Social Media & Public Relations Club",
    "Finance & Innovation Club",
    "Environment, Sustainability, Cultural & Sports Club",
    "HR, Business Analytics & Healthcare Club",
    "Career Advancement Committee",
    "Leadership, Industry Talks & Kaizen Club",
    "Alumni Networking Committee",
    "Certification, Skill Development & Library Committee",
];

const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: "easeOut" },
    },
};

const enter = (from) => ({
    hidden: { opacity: 0, ...from },
    visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: { duration: 0.9, ease: "easeOut" },
    },
});

const fromLeft = enter({ x: -80 });
const fromTop = enter({ y: -80 });


export default function ClubsCommittees() {
    return (
        <MotionConfig reducedMotion="user">
            <motion.section
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="overflow-hidden bg-white pb-12 sm:pb-16 lg:pb-[100px]"
            >
                {/* ── Header + cutouts ── */}
                <div className="relative flex flex-col items-center justify-center px-5 pb-10 pt-28 text-center sm:pt-36 lg:min-h-[320px] lg:py-12 2xl:min-h-[443px]">
                    {/* Camera: neeche se pink box ko touch karta hai */}
                    <motion.div
                        variants={fromLeft}
                        className="hidden md:block pointer-events-none absolute left-4 top-5 md:left-24 -rotate-5 w-[120px] sm:w-[230px] lg:-bottom-3 lg:top-auto lg:max-w-[340px]"
                    >
                        <motion.div
                            animate={{ rotate: [0, -3, 0] }}
                            className="origin-bottom"
                        >
                            <Image
                                src={CAMERA}
                                alt=""
                                width={290}
                                height={315}
                                unoptimized
                                className="block h-auto w-full"
                            />
                        </motion.div>
                    </motion.div>

                    {/* Disco ball: top-right */}
                    <motion.div
                        variants={fromTop}
                        className="pointer-events-none absolute right-1 top-4 w-[90px] sm:w-[200px] lg:w-[280px] 2xl:top-[40px]"
                    >
                        <motion.div
                            animate={{ rotate: [-5, 5, -5] }}
                            className="origin-top"
                        >
                            <Image
                                src={DISCO}
                                alt=""
                                width={285}
                                height={300}
                                unoptimized
                                className="block h-auto w-full"
                            />
                        </motion.div>
                    </motion.div>

                    <motion.h2
                        variants={fadeUp}
                        className="text-[28px] leading-[1.2] text-[#1B2B87] sm:text-[40px] 2xl:text-[52px]"
                    >
                        <span className="block font-bold">Clubs &amp; Committees</span>
                        <span className="block font-normal">at AIMS IBS</span>
                    </motion.h2>
                    <motion.p
                        variants={fadeUp}
                        className="mt-4 max-w-[640px] text-[14px] leading-relaxed text-[#1B2B87] 2xl:text-[16px]"
                    >
                        On campus, we have formalized some student groups where they
                        collaborate to achieve a shared goal.
                    </motion.p>
                </div>

                {/* ── Pink lined frame ── */}
                <div className="relative isolate mx-3 p-4 sm:mx-6 sm:p-8 lg:mx-auto lg:w-[80%] lg:max-w-[1534px] lg:px-[5%] lg:py-[70px] 2xl:py-[96px]">
                    <Image
                        src={PINK_BG}
                        alt=""
                        fill
                        unoptimized
                        className="-z-10 object-cover lg:object-fill"
                    />

                    {/* Cream box */}
                    <div className="bg-[#FDFAF0] px-5 py-6 sm:px-8 sm:py-8 lg:px-[60px] lg:py-10">
                        <ul className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10 xl:gap-x-16">
                            {CLUBS.map((club) => (
                                <motion.li
                                    key={club}
                                    variants={fadeUp}
                                    className="border-b border-[#1B2B8726]"
                                >
                                    <div className="group flex min-h-[56px] items-center gap-4 py-3 transition-transform duration-300 hover:translate-x-1.5 2xl:min-h-[73px]">
                                        <Image
                                            src={POINTER}
                                            alt=""
                                            width={28}
                                            height={28}
                                            unoptimized
                                            className="size-5 shrink-0 transition-transform duration-500 group-hover:rotate-90 2xl:size-7"
                                        />
                                        <span className="text-[14px] font-medium leading-snug text-[#1B2B87] sm:text-[15px] 2xl:text-[16px]">
                                            {club}
                                        </span>
                                    </div>
                                </motion.li>
                            ))}
                        </ul>

                        <motion.div variants={fadeUp} className="mt-8 flex justify-center">
                            <Link
                                href={EXPLORE_URL}
                                className="group inline-flex min-h-[50px] items-center justify-center gap-3 bg-brand-orange px-7 py-3 text-center text-[14px] font-semibold text-white transition hover:brightness-110 2xl:min-h-[58px] 2xl:text-[17px]"
                            >
                                Explore clubs &amp; committees
                                <span
                                    aria-hidden="true"
                                    className="transition-transform duration-300 group-hover:translate-x-1.5"
                                >
                                    →
                                </span>
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </motion.section>
        </MotionConfig>
    );
}