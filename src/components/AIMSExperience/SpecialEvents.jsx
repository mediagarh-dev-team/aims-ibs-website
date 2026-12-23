"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";

const IMG = `${process.env.IMG_PATH}images/aims-experience/`;

/* Apne actual file names yahan daalein */
const ARROW_LEFT = IMG + "left-arrow.svg";
const ARROW_RIGHT = IMG + "right-arrow.svg";

/* 4th event add karte hi desktop par arrows aa jayenge */
const EVENTS = [
    {
        title: "PARAKH – UG Induction Programme",
        text: "A 3-week immersive experience designed to develop inner potential, challenge perspectives, and align goals with who fresh UG students truly are.",
        img: "Image-placeholder.webp",
    },
    {
        title: "Lakshya",
        text: "The annual flagship national-level intercollegiate management fest where students participate in & witness various creative & cultural events.",
        img: "Image-placeholder-1.webp",
    },
    {
        title: "Roots to Fruits – PG Induction Programme",
        text: "An intensive, multi-dimensional introduction experience for all freshly enrolled Dual MBA students in the college.",
        img: "Image-placeholder-2.webp",
    },
];

const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.14 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 36 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, ease: "easeOut" },
    },
};

function ArrowButton({ src, label, disabled, onClick }) {
    return (
        <button
            type="button"
            aria-label={label}
            disabled={disabled}
            onClick={onClick}
            className="cursor-pointer transition duration-300 hover:scale-110 active:scale-95 disabled:pointer-events-none disabled:opacity-35"
        >
            <Image
                src={src}
                alt=""
                width={48}
                height={48}
                unoptimized
                className="size-10 lg:size-12"
            />
        </button>
    );
}

export default function SpecialEvents() {
    const trackRef = useRef(null);
    const [nav, setNav] = useState({ prev: false, next: false });

    const updateNav = useCallback(() => {
        const el = trackRef.current;
        if (!el) return;
        const prev = el.scrollLeft > 2;
        const next = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
        // value same ho to re-render nahi hoga
        setNav((old) =>
            old.prev === prev && old.next === next ? old : { prev, next }
        );
    }, []);

    useEffect(() => {
        const observer = new ResizeObserver(updateNav);
        observer.observe(trackRef.current);
        return () => observer.disconnect();
    }, [updateNav]);

    const slide = (direction) => {
        const el = trackRef.current;
        const card = el.firstElementChild;
        const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
        el.scrollBy({ left: direction * (card.offsetWidth + gap) });
    };

    const showArrows = nav.prev || nav.next;

    return (
        <MotionConfig reducedMotion="user">
            <motion.section
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="relative isolate overflow-hidden py-12 sm:py-16 lg:pb-[50px] 2xl:min-h-[865px]"
            >
                {/* Background + left pink strip */}
                <Image
                    src={IMG + "Container-1.webp"}
                    alt=""
                    fill
                    unoptimized
                    className="-z-20 object-cover"
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 -z-10 w-[15.6vw] bg-[#FAC5C5]"
                />

                <motion.h2
                    variants={fadeUp}
                    className="px-5 text-[30px] leading-[1.2] text-[#222A80] sm:px-8 sm:text-[42px] lg:pl-[40vw] xl:text-[48px] 2xl:text-[56px]"
                >
                    <span className="font-bold">Special events that shape</span>{" "}
                    <span className="block font-normal">the AIMS IBS Experience</span>
                </motion.h2>

                {/* Carousel: mobile 1, tablet 2, desktop 3 */}
                <ul
                    ref={trackRef}
                    onScroll={updateNav}
                    aria-label="Special events"
                    className="mx-5 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto py-2 [scrollbar-width:none] motion-safe:scroll-smooth sm:mx-8 lg:ml-[9.9vw] lg:mr-0 lg:mt-10 lg:gap-[30px] [&::-webkit-scrollbar]:hidden"
                >
                    {EVENTS.map((event, i) => (
                        <motion.li
                            key={event.title}
                            variants={fadeUp}
                            className="group flex shrink-0 basis-full snap-start flex-col bg-white p-5 sm:basis-[calc((100%-20px)/2)] lg:basis-[calc((100%-60px)/3)] xl:p-[30px] 2xl:min-h-[500px]"
                        >
                            <span className="text-[14px] font-bold text-brand-orange 2xl:text-[16px]">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <h3 className="mt-4 text-[20px] font-semibold leading-snug text-[#1B2B87] xl:text-[24px]">
                                {event.title}
                            </h3>
                            <p className="mb-8 mt-4 text-[14px] leading-relaxed text-[#1B2B87] 2xl:text-[16px]">
                                {event.text}
                            </p>

                            {/* mt-auto: saari images ek line me */}
                            <div className="relative mt-auto w-full md:h-[240px] overflow-hidden h-[200px]">
                                <Image
                                    src={IMG + event.img}
                                    alt={event.title}
                                    fill
                                    unoptimized
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                        </motion.li>
                    ))}
                </ul>

                {showArrows && (
                    <div className="mt-6 flex justify-end gap-3 px-5 sm:px-8">
                        <ArrowButton
                            src={ARROW_LEFT}
                            label="Previous event"
                            disabled={!nav.prev}
                            onClick={() => slide(-1)}
                        />
                        <ArrowButton
                            src={ARROW_RIGHT}
                            label="Next event"
                            disabled={!nav.next}
                            onClick={() => slide(1)}
                        />
                    </div>
                )}
            </motion.section>
        </MotionConfig>
    );
}