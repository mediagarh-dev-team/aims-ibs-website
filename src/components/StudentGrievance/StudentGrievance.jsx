"use client";

import React from "react";
import { motion } from "framer-motion";

const ease = "easeOut";

const PURPOSE_ITEMS = [
    {
        number: "01",
        text: "To provide a platform for students to raise concerns.",
    },
    {
        number: "02",
        text: "To ensure quick and fair resolution of issues.",
    },
    {
        number: "03",
        text: "To maintain trust and a positive academic environment.",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.08,
        },
    },
};

const fadeUp = {
    hidden: { opacity: 0, y: 18 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease },
    },
};

const cardVariants = {
    hidden: { opacity: 0, x: 24 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.15 },
    },
};

const boxesRight = {
    hidden: { opacity: 0, x: 40 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.8, ease },
    },
};

export default function StudentGrievance() {
    return (
        <section className="relative overflow-hidden bg-white py-16 lg:py-[100px]">
            {/* Top-Right Decorative Orange Pixel Cluster */}
            <motion.div
                aria-hidden="true"
                variants={boxesRight}
                className="pointer-events-none absolute right-4 top-4 h-5 w-11 bg-[url('/images/about-us/bg-shap-1.webp')] bg-contain bg-right bg-no-repeat md:right-8 md:h-7 md:w-16 lg:right-[2%] 3xl:right-[5%] 2xl:top-[71px] 2xl:h-9 2xl:w-21"
            />

            <div className="custom-container relative">
                <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
                    {/* Left Column: Eyebrow, Heading & Description */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="lg:col-span-6"
                    >
                        <motion.p
                            variants={fadeUp}
                            className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F04B1D] sm:text-xs"
                        >
                            STUDENT GRIEVANCE
                        </motion.p>

                        <motion.h2
                            variants={fadeUp}
                            className="mt-3 text-3xl font-semibold leading-[1.15] tracking-tight text-slate-950 sm:text-4xl lg:text-[42px] max-w-md"
                        >
                            What is a{" "}
                            <span className="font-bold italic text-slate-950">
                                Student Grievance?
                            </span>
                        </motion.h2>

                        <motion.p
                            variants={fadeUp}
                            className="mt-5  text-sm leading-relaxed text-[#424242] font-bold sm:text-[15px] lg:leading-[1.7]"
                        >
                            A grievance is any genuine concern, complaint, or dissatisfaction
                            that a student faces during their academic journey. At AIMS IBS, we
                            believe that a transparent and supportive grievance redressal
                            system helps ensure student well-being, fairness, and continuous
                            improvement.
                        </motion.p>
                    </motion.div>

                    {/* Right Column: Purple Purpose Card */}
                    <motion.div
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="lg:col-span-6"
                    >
                        <div className="w-full rounded-[2px] bg-gradient-to-br from-[#7A55E0] to-[#43358F] p-6 text-white shadow-sm sm:p-8 lg:p-10">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85 sm:text-xs">
                                PURPOSE OF THE GRIEVANCE CELL
                            </p>

                            <div className="mt-5 divide-y divide-white/20 border-t border-white/20">
                                {PURPOSE_ITEMS.map((item) => (
                                    <div
                                        key={item.number}
                                        className="flex flex-col md:items-center gap-2 py-5 first:pt-6 last:pb-2 sm:flex-row  sm:gap-6 lg:gap-8"
                                    >
                                        <span className="shrink-0 text-2xl tracking-tight text-white/60 font-bold sm:text-[28px] lg:text-[32px]">
                                            {item.number}
                                        </span>
                                        <p className="text-base font-bold leading-relaxed text-white sm:text-[18px] lg:text-[20px]">
                                            {item.text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}