"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const ease = "easeOut";
const headerVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease },
    },
};

const mapVariants = {
    hidden: { opacity: 0, scale: 0.96, y: 20 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.15 },
    },
};

const topLeftSteppedVariants = {
    hidden: { opacity: 0, x: -24, y: -24 },
    visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: { duration: 0.7, ease },
    },
};

const boxesRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};
export default function InternationalPresence() {

    return (
        <section className="bg-[#48328E] relative overflow-hidden py-16 lg:py-[100px]">
            {/* Top-Left Stepped Decorative Blocks */}
            <motion.div
                aria-hidden="true"
                variants={boxesRight}
                className="pointer-events-none absolute left-0 top-0 h-[50px] md:h-[100px] w-[60px] md:w-[120px] bg-[url('/images/alumni-network-placement/Cutout.webp')] bg-cover bg-right bg-no-repeat "
            />

            {/* Main Content Container */}
            <div className="custom-container relative">
                <motion.div
                    variants={headerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="flex flex-col justify-between gap-4 md:flex-row md:items-start md:gap-8"
                >
                    <h2 className=" text-white text-[28px] leading-tight sm:text-[32px] lg:text-[48px]">
                        International{" "}
                        <span className="font-bold italic text-white">Presence</span>
                    </h2>

                    <p className="max-w-md text-base font-normal text-white sm:text-[18px]">
                        Our global alumni are placed in some of the world&apos;s top
                        corporations across:
                    </p>
                </motion.div>

                {/* Bottom Row: Single World Map Image with All Pins & Labels */}
                <motion.div
                    variants={mapVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="mt-[30px] flex justify-center lg:mt-[64px]"
                >
                    <div className="relative w-full">
                        <Image
                            src={process.env.IMG_PATH + 'images/alumni-network-placement/World_map.webp'}
                            alt="International Presence world map highlighting Canada, USA, United Kingdom, Holland, Germany, France, Spain, Qatar, Dubai, Singapore, Malaysia, Australia, and New Zealand"
                            width={1200}
                            height={640}
                            priority
                            className="h-auto w-full select-none object-cover"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}