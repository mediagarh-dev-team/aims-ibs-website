'use client';

import { motion } from 'framer-motion';
import { fadeUp, fadeLeft, stagger, viewport } from '@/_lib/motion';

const sectionStagger = stagger(0.15);
const listStagger = stagger(0.08);

const items = [
    'Read every step carefully before you proceed.',
    'Make sure all the details you enter are accurate and complete.',
    'Keep scanned copies of the required documents ready.',
    'Pay the fees promptly to avoid delays.',
    'Check your registered email or SMS regularly for updates.',
    'Contact the admissions team if you face any problem.',
    'Admission is confirmed only after the token fee is paid and official confirmation is issued.',
];

export default function GeneralInstructions() {
    return (
        <motion.section
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative overflow-hidden bg-[#F3F0FF] py-14 lg:py-[100px]"
        >
            <div className="custom-container relative">
                <div className="grid items-start gap-10 md:gap-16 lg:gap-[80px] lg:grid-cols-[460px_1fr]">
                    {/* Left: heading */}
                    <motion.div variants={fadeLeft} className="lg:sticky lg:top-24">
                        <span className="inline-flex items-center gap-2 border border-[#43358F] px-3 py-[6px] text-[11px] font-semibold uppercase leading-none tracking-[0.15em] text-[#43358F] md:text-[13px]">
                            <span className="h-[6px] w-[6px] bg-[#E34A21]" />
                            Before You Apply
                        </span>

                        <h2 className="mt-4 text-[32px] leading-[1.1] text-black sm:text-[36px] lg:mt-5 lg:text-[48px]">
                            <span className="block font-light">General</span>
                            <span className="block font-bold italic">Instructions</span>
                        </h2>

                        <p className="mt-4 max-w-[400px] text-[13px] leading-[1.7] text-[#555] md:text-[15px]">
                            Please go through these points carefully before you start your application.
                        </p>
                    </motion.div>

                    {/* Right: list */}
                    <motion.ul variants={listStagger} className="flex flex-col">
                        {items.map((text, index) => (
                            <motion.li key={index} variants={fadeUp} className="border-b border-[#E3DEF8] last:border-b-0">
                                {/* transparent border by default so nothing shifts on hover */}
                                <div className="group flex w-full items-start gap-4 border border-transparent px-4 py-4 text-left transition-all duration-300 hover:border-[#E34A21] hover:bg-white hover:shadow-[0_10px_30px_-12px_rgba(227,74,33,0.45)] md:items-center md:px-5 md:py-[18px]">
                                    {/* number badge */}
                                    <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center bg-[#43358F] text-[14px] font-semibold text-white transition-colors duration-300 group-hover:bg-[#E34A21] md:h-[36px] md:w-[36px] md:text-[18px]">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>

                                    {/* text */}
                                    <span className="text-[14px] leading-[1.6] text-[#090909] transition-all duration-300 group-hover:font-semibold group-hover:text-black md:text-[16px]">
                                        {text}
                                    </span>
                                </div>
                            </motion.li>
                        ))}
                    </motion.ul>
                </div>
            </div>
        </motion.section>
    );
}