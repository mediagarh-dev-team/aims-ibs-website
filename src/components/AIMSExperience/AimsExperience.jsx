"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";

const IMG = `${process.env.IMG_PATH}images/aims-experience/`;
const VISIT_URL = "#"; // apna actual link yahan daalein

const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

const slideIn = (x, rotate) => ({
    hidden: { opacity: 0, x, rotate },
    visible: {
        opacity: 1,
        x: 0,
        rotate: 0,
        transition: { duration: 0.9, ease: "easeOut" },
    },
});

const fromLeft = slideIn(-90, -6);
const fromRight = slideIn(90, 6);

/* Halka floating effect */
const float = (delay = 0) => ({
    animate: { y: [0, -12, 0] },
});

export default function AimsExperience() {
    return (
        <MotionConfig reducedMotion="user">
            <motion.section
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative  flex flex-col items-center overflow-hidden bg-white pt-12 sm:pt-16 lg:min-h-screen lg:justify-start lg:pt-20 2xl:pt-[100px]"
            >
                {/* ── Content ── */}
                <motion.div
                    variants={container}
                    className="relative  z-10 mx-auto flex w-full max-w-[720px] flex-col items-center px-5 text-center lg:max-w-[540px] xl:max-w-[660px] 2xl:max-w-[740px]"
                >
                    <motion.span
                        variants={fadeUp}
                        className="text-[13px] font-bold uppercase text-[#FE5939] sm:text-[15px] 2xl:text-[18px]"
                    >
                        The AIMS IBS Experience
                    </motion.span>

                    <motion.h1
                        variants={fadeUp}
                        className="mt-4 text-[34px] font-semibold leading-tight text-[#1F2A80] sm:text-[46px] xl:text-[52px] 2xl:text-[60px]"
                    >
                        Living &gt; Learning
                    </motion.h1>

                    <motion.div
                        variants={fadeUp}
                        className="mt-4 text-[14px] leading-relaxed text-[#1F2A80] sm:text-[15px] 2xl:mt-6 2xl:text-[16px]"
                    >
                        <p className="font-bold">
                            Welcome to our world, welcome to the AIMS IBS
                        </p>
                        <p>
                            Learning at AIMS IBS isn&apos;t just confined to classrooms. Our
                            students take linear &amp; non-linear approaches, and every moment
                            lived on campus is a source of learning for students.
                        </p>
                    </motion.div>

                    <motion.div variants={fadeUp} className="mt-8 2xl:mt-[70px]">
                        <Link
                            href={VISIT_URL}
                            className="group inline-flex items-center gap-3 text-[15px] font-bold uppercase text-[#1F2A80] 2xl:text-[18px]"
                        >
                            Book a visit
                            <Image
                                src={IMG + "purple-arrow.svg"}
                                alt=""
                                width={44}
                                height={44}
                                unoptimized
                                className="size-10 transition-transform duration-500 group-hover:-rotate-20 group-hover:scale-110 2xl:size-11"
                            />
                        </Link>
                    </motion.div>

                    <motion.div variants={fadeUp} className="mt-6">
                        <motion.div
                            animate={{ rotate: [0, -6, 6, 0] }}
                        >
                            <Image
                                src={IMG + "Image.webp"}
                                alt=""
                                width={142}
                                height={93}
                                unoptimized
                                className="h-auto w-[110px] 2xl:w-[142px]"
                            />
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* ── Left image: sirf desktop (lg+) ── */}
                <div className="pointer-events-none  lg:left-[-8%] lg:top-[60%]  lg:-translate-y-1/2 lg:absolute lg:max-w-[540px]">
                    <motion.div variants={fromLeft}>
                        <motion.div {...float()}>
                            <Image
                                src={IMG + "HeroImage.webp"}
                                alt="AIMS IBS students on an outing"
                                width={500}
                                height={700}
                                unoptimized
                                className="h-auto w-full"
                            />
                        </motion.div>
                    </motion.div>
                </div>

                {/* ── Right image: mobile me content ke baad, desktop pe right side ── */}
                <div className="pointer-events-none hidden lg:block lg:absolute lg:right-[-8%] lg:top-1/2 lg:-translate-y-1/2 max-w-[540px]">
                    <motion.div variants={fromRight}>
                        <motion.div {...float(1.2)}>
                            <Image
                                src={IMG + "HeroImage-1.webp"}
                                alt="AIMS IBS students during a classroom activity"
                                width={440}
                                height={690}
                                unoptimized
                                className="h-auto w-full"
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </motion.section>
        </MotionConfig>
    );
}