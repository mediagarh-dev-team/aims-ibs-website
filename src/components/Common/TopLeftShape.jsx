'use client';

/**
 * TopRightShape
 *
 * The two-piece L-shaped decorative corner that appears top-right
 * across many sections. One wide horizontal bar + one tall vertical bar,
 * both animated in from origin-top-right.
 *
 * Props:
 *   color  — Tailwind bg class, e.g. 'bg-[#9080EE]' (default) | 'bg-[#F04B1D]' | 'bg-[#43358F]'
 *   size   — 'sm' | 'md' (default) | 'lg'
 *             sm  → h-7/w-10  / h-16/w-5    + lg:h-[50px]/lg:w-[100px]  / lg:h-[100px]/lg:w-[50px]
 *             md  → h-8/w-16  / h-16/w-8    + lg:h-[50px]/lg:w-[100px]  / lg:h-[100px]/lg:w-[50px]
 *             lg  → h-8/w-16  / h-16/w-8    + lg:h-[50px]/lg:w-[100px]  / lg:h-[148px]/lg:w-[50px]
 */

import { motion } from 'framer-motion';

const squareVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: 'backOut', delay: 0.3 } },
};

const SIZES = {
    sm: {
        h: 'h-7  w-10 lg:h-[50px]  lg:w-[100px]',
        v: 'h-16 w-5  lg:h-[100px] lg:w-[50px]',
    },
    md: {
        h: 'h-8  w-16 lg:h-[50px]  lg:w-[100px]',
        v: 'h-16 w-8  lg:h-[100px] lg:w-[50px]',
    },
    lg: {
        h: 'h-8  w-16 lg:h-[50px]  lg:w-[100px]',
        v: 'h-16 w-8  lg:h-[148px] lg:w-[50px]',
    },
    xl: {
        h: 'h-8  w-16 lg:h-[50px]  lg:w-[148px]',
        v: 'h-16 w-8  lg:h-[100px] lg:w-[50px]',
    },
    slim: {
        h: 'h-7  w-10 lg:h-[50px]  lg:w-[100px]',
        v: 'h-16 w-5  lg:h-[148px] lg:w-[50px]',
    },
};

export default function TopLeftShape({ color = 'bg-[#9080EE]', size = 'md' }) {
    const { h, v } = SIZES[size] ?? SIZES.md;

    return (
        <>
            {/* Horizontal bar */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                aria-hidden="true"
                className={`pointer-events-none absolute top-0 left-0 ${h}`}
            >
                <motion.span variants={squareVariants} className={`block h-full w-full origin-top-left ${color}`} />
            </motion.div>

            {/* Vertical bar */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                aria-hidden="true"
                className={`pointer-events-none absolute top-0 left-0 ${v}`}
            >
                <motion.span variants={squareVariants} className={`block h-full w-full origin-top-left ${color}`} />
            </motion.div>
        </>
    );
}
