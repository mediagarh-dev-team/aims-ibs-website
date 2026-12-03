"use client";

import React from "react";
import { motion } from "framer-motion";

const ease = "easeOut";

const GRIEVANCE_CATEGORIES = [
    {
        number: "01",
        title: "Academic Grievances",
        description:
            "Issues related to teaching methods, curriculum delivery, evaluation, or class scheduling.",
    },
    {
        number: "02",
        title: "Administrative Grievances",
        description:
            "Complaints related to facilities, hostel, transport, scholarships, or other support services.",
    },
    {
        number: "03",
        title: "Examination & Assessment Grievances",
        description:
            "Issues with marks, revaluation, delays in results, or unfair assessment practices.",
    },
    {
        number: "04",
        title: "Behavioral & Harassment Grievances",
        description:
            "Concerns about faculty/staff/student behavior, bullying, discrimination, or harassment.",
    },
    {
        number: "05",
        title: "Other Grievances",
        description:
            "Any issue not covered above that affects student life and well-being.",
    },
];

const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.05,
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
    hidden: { opacity: 0, y: 22 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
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

export default function GrievanceTypesSection() {
    return (
        <section className="relative overflow-hidden bg-[#F5F3FB] py-16 lg:py-[100px]">
            {/* Top-Right Decorative Orange Pixel Grid */}
            <motion.div
                aria-hidden="true"
                variants={boxesRight}
                className="pointer-events-none absolute right-4 top-4 h-5 w-11 bg-[url('/images/about-us/bg-shap-1.webp')] bg-contain bg-right bg-no-repeat md:right-8 md:h-7 md:w-16 lg:right-[2%] 3xl:right-[5%] 2xl:top-[71px] 2xl:h-9 2xl:w-21"
            />

            <div className="custom-container relative">
                {/* Centered Header */}
                <motion.div
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className=" text-center"
                >
                    <motion.p
                        variants={fadeUp}
                        className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF5700] sm:text-[13px]"
                    >
                        FIVE CATEGORIES
                    </motion.p>

                    <motion.h2
                        variants={fadeUp}
                        className="mt-2.5 font-semibold tracking-tight text-[30px] font-semibold leading-[1.12] tracking-tight sm:text-[32px] lg:text-[48px]"
                    >
                        Types of{" "}
                        <span className="font-bold italic text-slate-950">
                            Student Grievances
                        </span>
                    </motion.h2>
                </motion.div>

                {/* 5-Card Layout: 3 Columns Top Row + 2 Wide Columns Bottom Row on Desktop */}
                <motion.div
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-6 lg:gap-6"
                >
                    {GRIEVANCE_CATEGORIES.map((item, index) => {
                        // Top 3 cards span 2 of 6 cols (3 per row); bottom 2 cards span 3 of 6 cols (2 per row)
                        const gridSpanClass =
                            index < 3
                                ? "lg:col-span-2"
                                : index === 3
                                    ? "lg:col-span-3"
                                    : "sm:col-span-2 lg:col-span-3";

                        return (
                            <motion.article
                                key={item.number}
                                variants={cardVariants}
                                whileHover={{ y: -3 }}
                                className={`flex flex-col rounded-[2px] bg-white p-6 shadow-[0_2px_10px_rgba(30,27,75,0.03)] transition-shadow duration-300 hover:shadow-[0_10px_24px_rgba(30,27,75,0.07)] sm:p-7 lg:p-8 ${gridSpanClass}`}
                            >
                                <span className="text-[28px] font-bold tracking-tight text-[#43328B] sm:text-[30px] lg:text-[44px]">
                                    {item.number}
                                </span>

                                {/* Short Orange Accent Bar */}
                                <span
                                    aria-hidden="true"
                                    className="mt-3 h-[2px] w-6 bg-[#FF5700]"
                                />

                                <h3 className="mt-4 text-base font-bold leading-snug text-[#212121] sm:text-[18px] lg:text-[24px]">
                                    {item.title}
                                </h3>

                                <p className="mt-2.5 text-[14px] leading-relaxed text-[#424242] sm:text-[14px] lg:text-base lg:leading-[1.65]">
                                    {item.description}
                                </p>
                            </motion.article>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}