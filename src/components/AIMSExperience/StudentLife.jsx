"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";

const IMG = `${process.env.IMG_PATH}images/aims-experience/`;

/* Apne actual file names yahan daalein */
const FILM = IMG + "Image-4.webp";
const LINE = IMG + "line.svg";
const STAR = IMG + "Text.svg";
const ARROW = IMG + "red-arrow.svg";
const MEETING_URL = "#";

const PHOTOS = [
    { file: "student-img.webp", alt: "Students at the AIMS IBS campus" },
    { file: "student-img-1.webp", alt: "Students in a group activity" },
    { file: "student-img-2.webp", alt: "Students and faculty at an event" },
];

const STEPS = [
    {
        title: "Joins the College",
        text: "This is the start of a new life at our campus. They join a diverse community of students, where they are welcomed with high-energy induction events.",
    },
    {
        title: "Engages in Exceptional Learning",
        text: "Here’s how learning time is spent: 30% in classrooms; 70% figuring out concepts in practical scenarios. They primarily learn through working on real-world projects.",
    },
    {
        title: "Have a Lot of Fun",
        text: "Events & fests planned for the year will always keep them engaged, and these activities will push them to develop into a complete, holistic individual.",
    },
    {
        title: "Graduate with Honor",
        text: "They pursue higher education at a prestigious university or, with the help of our 263+ recruiter network, work at a top company.",
    },
];

/* Har element scroll me aane par khud animate hota hai */
const reveal = (from = { y: 30 }) => ({
    initial: { opacity: 0, ...from },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.65, ease: "easeOut" },
});

export default function StudentLife() {
    return (
        <MotionConfig reducedMotion="user">
            <section className="relative overflow-hidden bg-[#FAC5C5] py-12 sm:py-16 lg:py-[80px] 2xl:pb-[100px]">
                {/* Film strip: top-right */}
                <motion.div
                    {...reveal({ x: 80 })}
                    className="pointer-events-none absolute right-0 top-3 w-[90px] sm:w-[160px] lg:top-10 lg:w-[16vw] lg:max-w-[300px]"
                >
                    <Image
                        src={FILM}
                        alt=""
                        width={300}
                        height={225}
                        unoptimized
                        className="block h-auto w-full"
                    />
                </motion.div>

                <div className="px-5 sm:px-8 lg:px-[6vw]">
                    <motion.h2
                        {...reveal()}
                        className="pr-16 text-[30px] font-bold leading-[1.25] text-[#222A80] sm:text-[42px] xl:text-[48px] 2xl:text-[56px]"
                    >
                        The Life of an <br />
                        AIMS IBS Student
                    </motion.h2>

                    <div className="mt-8 grid gap-10 lg:mt-14 lg:grid-cols-[35%_1fr] lg:gap-20 2xl:mt-[100px]">
                        {/* ── Images: mobile me sabse pehle ── */}
                        <div className="grid content-start gap-5 sm:grid-cols-3 lg:grid-cols-1 lg:gap-12 lg:px-[0.5vw] 2xl:gap-[114px]">
                            {PHOTOS.map(({ file, alt }) => (
                                <motion.div
                                    key={file}
                                    {...reveal({ x: -60 })}
                                    className="mx-auto w-full max-w-[430px]"
                                >
                                    <Image
                                        src={IMG + file}
                                        alt={alt}
                                        width={430}
                                        height={306}
                                        unoptimized
                                        className="block h-auto w-full transition-transform duration-500 hover:-rotate-2 hover:scale-[1.03]"
                                    />
                                </motion.div>
                            ))}
                        </div>

                        {/* ── Timeline ── */}
                        <div className="relative flex flex-col gap-9 lg:justify-between">
                            {/* Line: pehle STAR ke center se shuru, sirf desktop */}
                            <motion.div
                                aria-hidden="true"
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.1 }}
                                className="absolute -bottom-[80px] left-[14px] top-[22px] z-2 hidden w-2 lg:block 2xl:-bottom-[100px] 2xl:top-[34px]"
                            >
                                <motion.div
                                    variants={{
                                        hidden: { clipPath: "inset(0% 0% 100% 0%)" },
                                        show: { clipPath: "inset(0% 0% 0% 0%)" },
                                    }}
                                    transition={{ duration: 1.8, ease: "easeInOut" }}
                                    style={{ backgroundImage: `url("${LINE}")` }}
                                    className="h-full w-full bg-[length:100%_auto] bg-top bg-repeat-y"
                                />
                            </motion.div>

                            <ol className="contents">
                                {STEPS.map((step) => (
                                    <motion.li
                                        key={step.title}
                                        {...reveal()}
                                        className="relative list-none lg:pl-[60px]"
                                    >
                                        <Image
                                            src={STAR}
                                            alt=""
                                            width={36}
                                            height={36}
                                            unoptimized
                                            className="absolute left-0 top-1 hidden size-9 lg:block 2xl:top-4"
                                        />
                                        <h3 className="text-[28px] font-light italic leading-tight text-[#222A80] sm:text-[34px] xl:text-[46px] 2xl:text-[60px]">
                                            {step.title}
                                        </h3>
                                        <p className="mt-3 text-[14px] leading-relaxed text-[#222A80] 2xl:mt-6 2xl:text-[16px]">
                                            {step.text}
                                        </p>
                                    </motion.li>
                                ))}
                            </ol>

                            <motion.div {...reveal()} className="lg:pl-[60px]">
                                <Link
                                    href={MEETING_URL}
                                    className="group inline-flex items-center gap-3 text-[14px] font-bold uppercase text-[#222A80] 2xl:text-[18px]"
                                >
                                    Next step: Our meeting!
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
                        </div>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}