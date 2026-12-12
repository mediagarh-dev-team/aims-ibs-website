"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { fadeUp, stagger, viewport } from "@/_lib/motion";

const ease = "easeOut";
const sectionStagger = stagger(0.2);

const IMG_BASE = `${process.env.NEXT_PUBLIC_IMG_PATH || process.env.IMG_PATH || ""}images/centres-of-excellence/`;

// Photo17.webp se Photo25.webp tak (public/images/centres-of-excellence/)
const GALLERY = Array.from({ length: 9 }, (_, index) => ({
    src: `${IMG_BASE}Photo${index + 17}.webp`,
    alt: `Centres of Excellence photo ${index + 1}`,
}));

// Dono rows mein alag images, isliye ek hi photo dono rows mein nahi aayegi
const ROWS = [
    // Upar: left se right (Photo17 - Photo21)
    { items: GALLERY.slice(0, 5), start: 0, reverse: true, duration: "45s" },
    // Neeche: right se left (Photo22 - Photo25)
    { items: GALLERY.slice(5), start: 5, reverse: false, duration: "40s" },
];

// Popup mein image ka slide animation
const slide = {
    hidden: (direction) => ({ opacity: 0, x: direction * 60 }),
    visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease } },
    exit: (direction) => ({ opacity: 0, x: direction * -60, transition: { duration: 0.2, ease } }),
};

function ArrowIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8" />
        </svg>
    );
}

function MarqueeRow({ items, start, reverse, duration, paused, onOpen }) {
    // Do same groups = bina ruke loop. Har group mein items 2 baar, taaki badi screen par gap na aaye.
    const group = [...items, ...items];

    return (
        <div className="gallery-row overflow-hidden">
            <div
                className="gallery-track flex w-max"
                style={{
                    animationDuration: duration,
                    animationDirection: reverse ? "reverse" : "normal",
                    animationPlayState: paused ? "paused" : undefined,
                }}
            >
                {[0, 1].map((copy) => (
                    <ul key={copy} className={`flex shrink-0 gap-2 pr-2 sm:gap-3 sm:pr-3 ${copy ? "gallery-copy" : ""}`}>
                        {group.map((image, index) => {
                            const duplicate = copy > 0 || index >= items.length;
                            return (
                                <li
                                    key={index}
                                    aria-hidden={duplicate || undefined}
                                    className={`group relative aspect-[4/3] w-[190px] shrink-0 overflow-hidden bg-slate-100 sm:w-[240px] lg:w-[280px] 2xl:w-[320px] ${duplicate ? "gallery-copy" : ""}`}
                                >
                                    <Image
                                        src={image.src}
                                        alt={duplicate ? "" : image.alt}
                                        fill
                                        sizes="(max-width: 640px) 190px, (max-width: 1024px) 240px, 320px"
                                        unoptimized
                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                    />
                                    <button
                                        type="button"
                                        aria-label={`Open ${image.alt}`}
                                        tabIndex={duplicate ? -1 : 0}
                                        onClick={(event) => onOpen(start + (index % items.length), event.currentTarget)}
                                        className="absolute right-2 top-2 flex h-8 w-8 cursor-pointer items-center justify-center bg-white text-[#43328F] shadow-sm transition-colors duration-300 hover:bg-[#43328F] hover:text-white sm:right-3 sm:top-3"
                                    >
                                        <ArrowIcon />
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                ))}
            </div>
        </div>
    );
}

function Lightbox({ index, direction, onClose, onStep }) {
    const dialogRef = useRef(null);
    const image = GALLERY[index];

    // Page scroll lock + focus popup ke andar
    useEffect(() => {
        const overflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        dialogRef.current?.focus();
        return () => {
            document.body.style.overflow = overflow;
        };
    }, []);

    // Keyboard: Esc, left/right arrows, Tab popup ke andar hi rahe
    useEffect(() => {
        const handleKey = (event) => {
            if (event.key === "Escape") onClose();
            if (event.key === "ArrowLeft") onStep(-1);
            if (event.key === "ArrowRight") onStep(1);
            if (event.key !== "Tab") return;

            const buttons = dialogRef.current?.querySelectorAll("button");
            if (!buttons?.length) return;
            const first = buttons[0];
            const last = buttons[buttons.length - 1];
            const current = document.activeElement;

            if (event.shiftKey && (current === first || current === dialogRef.current)) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && current === last) {
                event.preventDefault();
                first.focus();
            }
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [onClose, onStep]);

    const control =
        "absolute z-10 flex h-10 w-10 cursor-pointer items-center justify-center bg-white text-lg text-[#43328F] transition-colors duration-300 hover:bg-[#43328F] hover:text-white sm:h-11 sm:w-11";

    return (
        <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Image gallery"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/90 p-4 outline-none sm:p-8"
        >
            <button type="button" aria-label="Close gallery" onClick={onClose} className={`${control} right-3 top-3 sm:right-6 sm:top-6`}>
                ✕
            </button>

            <motion.div
                initial={{ scale: 0.92 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.92 }}
                transition={{ duration: 0.3, ease }}
                onClick={(event) => event.stopPropagation()}
                className="relative h-[70vh] w-full max-w-5xl overflow-hidden"
            >
                <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                        key={index}
                        custom={direction}
                        variants={slide}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        onDragEnd={(_, info) => {
                            if (info.offset.x < -60) onStep(1);
                            if (info.offset.x > 60) onStep(-1);
                        }}
                        className="absolute inset-0 cursor-grab active:cursor-grabbing"
                    >
                        <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            sizes="100vw"
                            unoptimized
                            draggable={false}
                            className="object-contain"
                        />
                    </motion.div>
                </AnimatePresence>
            </motion.div>

            <div onClick={(event) => event.stopPropagation()}>
                <button type="button" aria-label="Previous image" onClick={() => onStep(-1)} className={`${control} bottom-4 left-4 sm:bottom-auto sm:left-6 sm:top-1/2 sm:-translate-y-1/2`}>
                    ←
                </button>
                <button type="button" aria-label="Next image" onClick={() => onStep(1)} className={`${control} bottom-4 right-4 sm:bottom-auto sm:right-6 sm:top-1/2 sm:-translate-y-1/2`}>
                    →
                </button>
            </div>

            <p aria-live="polite" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-white">
                {index + 1} / {GALLERY.length}
            </p>
        </motion.div>
    );
}

export default function Gallery() {
    const [[active, direction], setState] = useState([null, 1]);
    const openerRef = useRef(null);
    const isOpen = active !== null;

    const open = (index, button) => {
        openerRef.current = button;
        setState([index, 1]);
    };

    const close = useCallback(() => {
        setState([null, 1]);
        openerRef.current?.focus({ preventScroll: true });
    }, []);

    const step = useCallback((value) => {
        setState(([current]) =>
            current === null ? [null, value] : [(current + value + GALLERY.length) % GALLERY.length, value]
        );
    }, []);

    return (
        <motion.section
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            aria-label="Photo gallery"
            className="relative overflow-hidden bg-white py-8 sm:py-10 lg:py-14"
        >
            <style>{`
                @keyframes gallery-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
                .gallery-track { animation: gallery-marquee linear infinite; }
                .gallery-row:hover .gallery-track,
                .gallery-row:focus-within .gallery-track { animation-play-state: paused !important; }
                @media (prefers-reduced-motion: reduce) {
                    .gallery-track { animation: none; }
                    .gallery-row { overflow-x: auto; }
                    .gallery-copy { display: none; }
                }
            `}</style>

            <div className="relative space-y-2 sm:space-y-3">
                {ROWS.map((row) => (
                    <motion.div key={row.start} variants={fadeUp}>
                        <MarqueeRow {...row} paused={isOpen} onOpen={open} />
                    </motion.div>
                ))}

                {/* Dono side ka white fade */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white to-transparent sm:w-20 lg:w-32" />
                <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent sm:w-20 lg:w-32" />
            </div>

            {typeof document !== "undefined" &&
                createPortal(
                    <AnimatePresence>
                        {isOpen && <Lightbox index={active} direction={direction} onClose={close} onStep={step} />}
                    </AnimatePresence>,
                    document.body
                )}
        </motion.section>
    );
}