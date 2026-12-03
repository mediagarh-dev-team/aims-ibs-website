"use client";

import React from "react";
import { motion } from "framer-motion";

const ease = "easeOut";

const PILLARS = ["Fairness", "Transparency", "A safe environment"];

const leftPanelVariants = {
    hidden: { opacity: 0, x: -24 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease },
    },
};

const rightPanelVariants = {
    hidden: { opacity: 0, x: 24 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.12 },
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

export default function RaiseGrievanceSection() {
    return (
        <section className="relative overflow-hidden bg-white py-16 lg:py-[100px]">
            {/* Top-Right Decorative Orange Pixel Grid */}
            <motion.div
                aria-hidden="true"
                variants={boxesRight}
                className="pointer-events-none absolute right-4 top-4 h-5 w-11 bg-[url('/images/about-us/bg-shap-1.webp')] bg-contain bg-right bg-no-repeat md:right-8 md:h-7 md:w-16 lg:right-[2%] 3xl:right-[5%] 2xl:h-9 2xl:w-21"
            />

            {/* Bottom-Left Amber Corner Accent */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-7 w-7 bg-amber-400 sm:h-8 sm:w-8 md:h-10 md:w-10"
            />

            <div className="custom-container relative">
                <div className="mx-auto grid grid-cols-1 overflow-hidden rounded-[2px] border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(30,27,75,0.06)] lg:grid-cols-12">
                    {/* Left Purple Info Panel */}
                    <motion.div
                        variants={leftPanelVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="flex flex-col justify-between bg-gradient-to-br from-[#7A55E0] to-[#43358F] p-[26px] text-white sm:p-[30px] lg:col-span-4 lg:p-[48px]"
                    >
                        <div className="d-flex flex-column gap-[28px]">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75 sm:text-[13px]">
                                STUDENT GRIEVANCE CELL
                            </p>

                            <h2 className="mt-4 text-[30px] font-semibold leading-[1.12] tracking-tight text-white sm:text-[32px] lg:text-[48px]">
                                Raise a{" "}
                                <span className="block font-bold italic">Grievance</span>
                            </h2>

                            <p className="mt-5 text-[14px] font-medium text-white/90 sm:text-[16px]">
                                Submit Grievance Form
                            </p>

                            <div className="my-5 h-px w-full bg-white/20" />

                            <ul className="space-y-3">
                                {PILLARS.map((pillar) => (
                                    <li
                                        key={pillar}
                                        className="flex items-center gap-2.5 text-base font-medium text-white/95 sm:text-[18px]"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="h-1.5 w-1.5 shrink-0  bg-[#F04B1D]"
                                        />
                                        <span>{pillar}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>

                    {/* Right Form Slot (Blank Placeholder for Your Form) */}
                    <motion.div
                        variants={rightPanelVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="flex flex-col bg-white p-7 sm:p-9 lg:col-span-8 lg:p-10"
                    >
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4A329C] sm:text-[11px]">
                            SUBMIT GRIEVANCE FORM
                        </p>

                        {/* Blank Form Space — Drop your custom form component or JSX here */}
                        <div
                            data-slot="grievance-form-space"
                            className="mt-5 min-h-[340px] w-full flex-1 sm:min-h-[370px]"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}