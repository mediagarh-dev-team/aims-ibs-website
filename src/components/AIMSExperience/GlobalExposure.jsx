"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";

const IMG = `${process.env.IMG_PATH}images/aims-experience/`;

/* Apne actual file names yahan daalein */
const BACKGROUND = IMG + "Container.webp";
const PHOTO = IMG + "Group179.webp";

const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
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
    hidden: { opacity: 0, x: -80, rotate: -8 },
    visible: {
        opacity: 1,
        x: 0,
        rotate: 0,
        transition: { duration: 0.9, ease: "easeOut" },
    },
};

export default function GlobalExposure() {
    return (
        <MotionConfig reducedMotion="user">
            <motion.section
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="relative isolate flex items-center overflow-hidden bg-[#3B2E83] py-12 sm:py-16 2xl:min-h-[592px]"
            >
                <Image
                    src={BACKGROUND}
                    alt=""
                    fill
                    unoptimized
                    className="-z-10 object-cover"
                />

                <div className="flex w-full flex-col items-center gap-8 px-10 text-center lg:flex-row lg:gap-20 lg:px-[6vw] lg:text-left">
                    {/* ── Image: desktop me left, mobile me upar ── */}
                    <motion.div
                        variants={photoIn}
                        className="w-full max-w-[460px] shrink-0 lg:w-[30vw] lg:max-w-[580px]"
                    >
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                        >
                            <Image
                                src={PHOTO}
                                alt="Illustrated city skyline representing global exposure"
                                width={577}
                                height={394}
                                unoptimized
                                className="block h-auto w-full scale-145"
                            />
                        </motion.div>
                    </motion.div>

                    {/* ── Content ── */}
                    <motion.div variants={container} className="min-w-0 lg:flex-1">
                        <motion.h2
                            variants={fadeUp}
                            className="text-[28px] font-bold leading-[1.2] text-[#FDFAF0] sm:text-[40px] lg:text-[34px] xl:text-[44px] 2xl:text-[48px]"
                        >
                            Unprecedented Global Exposure!
                        </motion.h2>
                        <motion.p
                            variants={fadeUp}
                            className="mx-auto mt-4 max-w-[820px] text-[14px] leading-relaxed text-[#FDFAF0] sm:text-[15px] lg:mx-0 2xl:mt-6 2xl:text-[16px]"
                        >
                            We are partnered with 7+ universities abroad to provide our
                            students with the excellence of international certifications and
                            global career training. In this sense, at AIMS IBS, students
                            don&apos;t only live an Indian life, but also an international one.
                        </motion.p>
                    </motion.div>
                </div>
            </motion.section>
        </MotionConfig>
    );
}