"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";

const IMG = `${process.env.IMG_PATH}images/aims-experience/`;

/* Apne actual file names yahan daalein */
const BACKGROUND = IMG + "Container-4.webp";
const PHOTO = IMG + "cta-img.webp";
const ARROW = IMG + "red-arrow.svg";
const CONTACT_URL = "#";

const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.14 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

const photoIn = {
    hidden: { opacity: 0, x: 80, rotate: 8 },
    visible: {
        opacity: 1,
        x: 0,
        rotate: 0,
        transition: { duration: 0.9, ease: "easeOut" },
    },
};

export default function ExperienceCta() {
    return (
        <MotionConfig reducedMotion="user">
            <motion.section
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="relative isolate flex items-center overflow-hidden bg-[#5247A8] py-12 sm:py-16 lg:py-[70px] 2xl:min-h-[638px]"
            >
                <Image
                    src={BACKGROUND}
                    alt=""
                    fill
                    unoptimized
                    className="-z-10 object-cover"
                />

                <div className="flex w-full flex-col custom-container relative z-10 items-center  gap-10 px-5 text-center lg:flex-row lg:gap-0 lg:px-0 lg:text-left">
                    {/* ── Content ── */}
                    <motion.div
                        variants={container}
                        className="md:w-[60%]"
                    >
                        <motion.h2
                            variants={fadeUp}
                            className="text-[30px] leading-[1.3] text-white sm:text-[42px] lg:text-[34px] xl:text-[46px] 2xl:text-[58px]"
                        >
                            <span className="block font-bold">Want to experience</span>
                            <span className="block font-light">this yourself?</span>
                        </motion.h2>

                        <motion.div variants={fadeUp} className="mt-4 2xl:mt-6">
                            <Link
                                href={CONTACT_URL}
                                className="group inline-flex items-center gap-3 text-[14px] font-semibold uppercase text-white 2xl:text-[18px]"
                            >
                                Contact us
                                <Image
                                    src={ARROW}
                                    alt=""
                                    width={44}
                                    height={44}
                                    unoptimized
                                    className="size-10 transition-transform duration-500 group-hover:-rotate-20 group-hover:scale-110"
                                />
                            </Link>
                        </motion.div>
                    </motion.div>

                    {/* ── Photo: mobile me content ke neeche ── */}
                    <motion.div
                        variants={photoIn}
                        className="w-[340px]"
                    >
                        <motion.div
                        >
                            <Image
                                src={PHOTO}
                                alt="AIMS IBS students together at a bookstore"
                                width={357}
                                height={490}
                                unoptimized
                                className="block h-auto w-full transition-transform duration-500 hover:rotate-2 md:scale-105"
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </motion.section>
        </MotionConfig>
    );
}