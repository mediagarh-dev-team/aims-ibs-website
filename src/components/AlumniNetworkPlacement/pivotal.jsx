"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeLeft, fadeUp, stagger, viewport } from "@/_lib/motion";

const ease = "easeOut";

const sectionStagger = stagger(0.2);
const textStagger = stagger(0.15);
const listStagger = stagger(0.08);

const PIVOTAL_POINTS = [
    "Strengthening global placement opportunities",
    "Supporting student internships abroad",
    "Facilitating knowledge exchange across industries",
    "Building a lifelong community of professionals",
];

// Decorative shapes
const boxesLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};

const boxesRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};

const bottomPinkShape = {
    hidden: { opacity: 0, x: -24, y: 24 },
    visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: { duration: 0.8, ease, delay: 0.25 },
    },
};

export default function Pivotal() {
    const imageSrc = `${process.env.NEXT_PUBLIC_IMG_PATH || process.env.IMG_PATH || ""}images/alumni-network-placement/Expansive.webp`;

    return (
        <motion.section
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-[96px]"
        >
            {/* Top-Left & Top-Right Decorative Pixel Shapes */}
            <motion.div
                aria-hidden="true"
                variants={boxesLeft}
                className="pointer-events-none absolute left-4 top-4 h-5 w-11 bg-[url('/images/about-us/bg-shap-3.webp')] bg-contain bg-left bg-no-repeat md:left-8 md:h-7 md:w-16 lg:left-[2%] 2xl:top-[71px] 2xl:h-9 2xl:w-21 3xl:left-[5%]"
            />
            <motion.div
                aria-hidden="true"
                variants={boxesRight}
                className="pointer-events-none absolute right-4 top-4 h-5 w-11 bg-[url('/images/about-us/bg-shap-1.webp')] bg-contain bg-right bg-no-repeat md:right-8 md:h-7 md:w-16 lg:right-[2%] 2xl:top-[71px] 2xl:h-9 2xl:w-21 3xl:right-[5%]"
            />

            {/* Bottom-Left Pink Accent Block */}
            <motion.div
                aria-hidden="true"
                variants={bottomPinkShape}
                className="pointer-events-none absolute bottom-0 left-0 h-7 w-7 bg-[#F472B6] sm:h-8 sm:w-8 md:h-10 md:w-10"
            />

            <div className="custom-container relative">
                <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-[50%_1fr] md:gap-8 lg:gap-12 xl:gap-[52px]">
                    {/* Left: Campus Image */}
                    <motion.div
                        variants={fadeLeft}
                        className="group relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-slate-100 shadow-sm"
                    >
                        <Image
                            src={imageSrc}
                            alt="AIMS IBS campus entrance with students and faculty"
                            fill
                            sizes="(max-width: 768px) 100vw, 46vw"
                            quality={100}
                            unoptimized
                            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                    </motion.div>

                    {/* Right: Heading, Orange Square Bullet List & Closing Line */}
                    <motion.div variants={textStagger} className="min-w-0">
                        <motion.h2
                            variants={fadeUp}
                            className="text-[28px] font-normal leading-[1.18] tracking-tight text-black sm:text-[34px] lg:text-[42px] xl:text-[48px]"
                        >
                            This expansive alumni network plays a{" "}
                            <span className="font-bold italic text-slate-950">
                                pivotal role in:
                            </span>
                        </motion.h2>
                        <motion.ul
                            variants={listStagger}
                            className="mt-6 space-y-3.5 sm:mt-7 sm:space-y-4"
                        >
                            {PIVOTAL_POINTS.map((point) => (
                                <motion.li
                                    key={point}
                                    variants={fadeUp}
                                    className="flex items-start gap-3 text-sm leading-relaxed text-black sm:text-[15px] lg:text-[16px]"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="mt-1.5 h-2.5 w-2.5 shrink-0 bg-[#F04B1D]"
                                    />
                                    <span>{point}</span>
                                </motion.li>
                            ))}
                        </motion.ul>
                        <motion.p
                            variants={fadeUp}
                            className="mt-6 max-w-[540px] text-xs leading-relaxed text-black sm:mt-7 sm:text-sm lg:text-[15px] lg:leading-[1.65]"
                        >
                            Whether you dream of working in a startup in Bengaluru or a Fortune
                            500 in New York, you&apos;ll find an AIMS IBS alumnus lighting the
                            path forward.
                        </motion.p>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}