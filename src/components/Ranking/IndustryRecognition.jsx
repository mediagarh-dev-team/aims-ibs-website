"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/* ─────────────────────────────────────────────
   Data — International & Industry Partnership cards
───────────────────────────────────────────── */
const PARTNER_CARDS = [
    {
        id: 1,
        icon: "images/ranking/Group 160.webp",
        iconAlt: "Academic tie-ups icon",
        text: "4500+ Top MNCs & Indian Corporates Recruited Our Students",
    },
    {
        id: 2,
        icon: "images/ranking/Group 161.webp",
        iconAlt: "Industry collaboration icon",
        text: "10+ Industry Partners to Endorse Certificate",
    },
    {
        id: 3,
        icon: "images/ranking/Group 160.webp",
        iconAlt: "Academic tie-ups icon",
        text: "Only B-School to Offer ‘5P’ (Power Packed Placement Preparation Program) Programs",
    },
];

const sectionVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
};

const headingVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.97 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
};

const partnerCardVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

/* ─────────────────────────────────────────────
   Partner Card Component
───────────────────────────────────────────── */
function PartnerCard({ icon, iconAlt, text }) {
    return (
        <motion.div
            variants={partnerCardVariants}
            className="flex items-center gap-4 border border-[#000000] bg-white px-5 py-4 shadow-sm
                 sm:gap-5 sm:px-6 sm:py-5"
        >
            {/* Left orange accent line */}
            {/* <span aria-hidden="true" className="h-full w-1 shrink-0 self-stretch bg-brand-orange rounded-full" /> */}

            {/* Icon */}
            <div className="relative h-10 w-10 shrink-0 sm:h-11 sm:w-11">
                <Image
                    src={process.env.IMG_PATH + icon}
                    alt={iconAlt}
                    fill
                    sizes="44px"
                    className="object-contain"
                    quality={100}
                    unoptimized
                />
            </div>

            {/* Text */}
            <p className="text-[18px] font-medium leading-[20px] text-black sm:text-[20px] lg:text-[20px]">
                {text}
            </p>
        </motion.div>
    );
}

/* ─────────────────────────────────────────────
   Main Component
───────────────────────────────────────────── */
export default function IndustryRecognition() {
    return (
        <motion.section
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="relative overflow-hidden bg-white py-14 lg:py-20 xl:py-24"
        >
            <div className="custom-container relative z-10">
                <motion.h2
                    variants={headingVariants}
                    className=" text-center text-[28px] lg:text-[34px] xl:text-[48px] "
                >
                    <span>Industry </span>
                    <span className="font-bold italic">Recognition</span>
                </motion.h2>

                {/* 2 partner cards */}
                <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-10 lg:gap-[24px]">
                    {PARTNER_CARDS.map((card) => (
                        <PartnerCard key={card.id} {...card} />
                    ))}
                </div>
            </div>
        </motion.section>
    );
}
