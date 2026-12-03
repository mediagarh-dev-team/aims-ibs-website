"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
const ease = 'easeOut';

const ALUMNI_CITIES = [
    "Ahmedabad", "Gandhinagar", "Surat",
    "Panaji", "Kochi", "Gurgaon", "New Delhi",
    "Allahabad", "Varanasi", "Dehradun", "Jaipur",
    "Lucknow", "Patna", "Ranchi", "Kolkata",
    "Cuttack", "Bhopal", "Bhubaneswar", "Raipur",
    "Chandigarh", "Hyderabad", "Indore",
    "Mumbai", "Pune", "Bengaluru", "Chennai",
    "Coimbatore", "Guwahati",
];

// Animation Variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.03,
            delayChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: "easeOut" },
    },
};

const mapVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
    },
};
const boxesRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};
export default function AlumniNetwork() {
    return (
        <section className="relative overflow-hidden bg-white py-16 lg:py-[100px]"
        >
            {/* Top-Right Decorative Pixel Grid */}
            <motion.div
                aria-hidden="true"
                variants={boxesRight}
                className="pointer-events-none absolute right-4 top-4 h-5 w-11 bg-[url('/images/alumni-network-placement/Frame.webp')] bg-contain bg-right bg-no-repeat md:right-8 md:h-7 md:w-16 lg:right-[2%] 3xl:right-[5%] 2xl:top-[71px] 2xl:h-9 2xl:w-21"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 bg-amber-400 md:h-10 md:w-10"
            />

            {/* Main Content Container */}
            <div className="custom-container relative">
                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">

                    {/* Left Side: Title, Subtitle & City Tags */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="md:col-span-6 lg:col-span-4"
                    >
                        <motion.h2
                            variants={itemVariants}
                            className="text-[28px] leading-tight text-black  sm:text-[32px] lg:text-[48px]"
                        >
                            National{" "}
                            <span className="font-bold italic text-black">
                                Alumni Network
                            </span>
                        </motion.h2>

                        <motion.p
                            variants={itemVariants}
                            className="mt-3 text-base font-normal text-[#424242] sm:text-[18px]"
                        >
                            Alumni working in 27 cities
                        </motion.p>

                        {/* City Badges Flex-Wrap */}
                        <motion.div
                            variants={containerVariants}
                            className="mt-7 flex flex-wrap gap-3"
                        >
                            {ALUMNI_CITIES.map((city) => (
                                <motion.span
                                    key={city}
                                    variants={itemVariants}
                                    whileHover={{
                                        y: -2,
                                        borderColor: "#cbd5e1",
                                        boxShadow: "0 4px 10px -2px rgba(0, 0, 0, 0.06)",
                                    }}
                                    className="cursor-default border border-[#E6E1F7] bg-white px-3 py-1.5 text-[15px] font-medium text-[#212121] transition-colors"
                                >
                                    {city}
                                </motion.span>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right Side: Single Pre-annotated India Map Image */}
                    <motion.div
                        variants={mapVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="flex justify-center md:col-span-6 lg:col-span-8"
                    >
                        <div className="relative w-full p-0 md:p-4">
                            <Image
                                src={process.env.IMG_PATH + 'images/alumni-network-placement/India_map.webp'}
                                alt="National Alumni Network map showing alumni across 27 Indian cities"
                                width={850}
                                height={780}
                                priority
                                className="h-auto w-full object-cover select-none"
                            />
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}