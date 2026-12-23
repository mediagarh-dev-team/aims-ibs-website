"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import BottomLeftSquare from "../Common/BottomLeftSquare";

/* Highlighted letters (orange): P and R */
const LETTERS = [
    { char: "S", active: false },
    { char: "P", active: true },
    { char: "A", active: false },
    { char: "R", active: true },
    { char: "K", active: false },
];

/* Apne actual links yahan daalein */
const JOIN_URL = "#";
const HANDBOOK_URL = "#";

const sectionVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

const btnBase =
    "flex h-[52px] w-full items-center justify-center px-6 text-center text-[15px] transition-all duration-300 xl:h-[60px] xl:text-[16px]";

export default function SparkCta() {
    return (
        <motion.section
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative overflow-hidden bg-[linear-gradient(165deg,#7A55DF_0%,#5F45BA_35%,#43348F_75%)] py-14 sm:py-20 xl:py-[120px]"
        >
            <div className="custom-container relative z-10">
                <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-14">
                    {/* Left: heading + SPARK letters */}
                    <motion.div variants={fadeUp} className="min-w-0 flex-1">
                        <h2 className="max-w-[860px] text-[24px] font-bold leading-[1.3] text-white sm:text-[30px] lg:text-[32px] xl:text-[38px] xl:leading-[1.28]">
                            The SPARK Program ensures our students{" "}
                            not only excel in placements but{" "}
                            <em className="italic text-[#FFB09A]">
                                thrive in alls
                                aspects of personal and professional life.
                            </em>
                        </h2>

                        <div
                            role="img"
                            aria-label="SPARK"
                            className="mt-8 flex gap-2 sm:gap-3 xl:mt-12"
                        >
                            {LETTERS.map(({ char, active }) => (
                                <span
                                    key={char}
                                    aria-hidden="true"
                                    className={`flex size-12 items-center justify-center text-[24px] font-bold text-white sm:size-14 sm:text-[28px] xl:size-14 xl:text-[32px] ${active ? "bg-brand-orange" : "bg-white/15"
                                        }`}
                                >
                                    {char}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: buttons */}
                    <motion.div
                        variants={fadeUp}
                        className="flex w-full flex-col gap-3 sm:max-w-[380px] lg:mt-1.5 lg:w-[280px] lg:shrink-0 xl:w-[380px] xl:gap-4"
                    >
                        <Link
                            href={JOIN_URL}
                            className={`${btnBase} bg-brand-orange font-semibold text-white hover:brightness-110`}
                        >
                            Join Today
                        </Link>
                        <a
                            href={HANDBOOK_URL}
                            download
                            className={`${btnBase} border border-white/80 font-normal uppercase text-white hover:bg-white hover:text-brand-purple`}
                        >
                            Download Handbook
                        </a>
                    </motion.div>
                </div>
            </div>

            {/* Yellow square: bottom-left corner */}
            <BottomLeftSquare color="bg-[#F2C200]" />
        </motion.section>
    );
}