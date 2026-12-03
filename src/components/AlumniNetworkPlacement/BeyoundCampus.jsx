import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeLeft, fadeUp, stagger, viewport } from '@/_lib/motion';

const ease = 'easeOut';

const sectionStagger = stagger(0.2);
const textStagger = stagger(0.15);

// Decorative shapes
const boxesLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};
const boxesRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};
const shapeBottom = {
    hidden: { opacity: 0, x: 60, y: 60 },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: 1, ease, delay: 0.3 } },
};

export default function BeyoundCampus() {
    return (
        <motion.section
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative overflow-hidden bg-[#43358F] py-16 lg:py-[100px]"
        >
            {/* 3x3 boxes, top-left and top-right (move in from the sides) */}
            <motion.div
                aria-hidden="true"
                variants={boxesLeft}
                className="pointer-events-none absolute left-4 top-4 h-5 w-11 bg-[url('/images/about-us/bg-shap-3.webp')] bg-contain bg-left bg-no-repeat md:left-8 md:h-7 md:w-16 lg:left-[2%] 3xl:left-[5%] 2xl:top-[71px] 2xl:h-9 2xl:w-21"
            />
            <motion.div
                aria-hidden="true"
                variants={boxesRight}
                className="pointer-events-none absolute right-4 top-4 h-5 w-11 bg-[url('/images/about-us/bg-shap-1.webp')] bg-contain bg-right bg-no-repeat md:right-8 md:h-7 md:w-16 lg:right-[2%] 3xl:right-[5%] 2xl:top-[71px] 2xl:h-9 2xl:w-21"
            />

            {/* Bottom-right shape (slides up and in) */}
            <motion.div
                aria-hidden="true"
                variants={shapeBottom}
                className="pointer-events-none absolute bottom-0 right-0 aspect-[82/52] w-[90px] bg-[url('/images/about-us/bg-shap-2.webp')] bg-contain bg-right-bottom bg-no-repeat sm:w-[110px] lg:w-[150px]"
            />

            <div className="custom-container relative">
                <div className="grid items-center gap-8 md:grid-cols-[48%_1fr] md:gap-10 xl:gap-[50px]">
                    {/* Left: image (add your own) */}
                    <motion.div variants={fadeLeft} className="group relative aspect-[2/1] w-full h-full overflow-hidden">
                        <Image
                            src={process.env.IMG_PATH + 'images/alumni-network-placement/Campuse.webp'}
                            alt="AIMS IBS campus and faculty"
                            fill
                            sizes="100vw"
                            quality={100}
                            unoptimized
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                    </motion.div>

                    {/* Right: content */}
                    <motion.div variants={textStagger}>
                        <motion.h2 variants={fadeUp} className="text-[28px] leading-tight text-white sm:text-[32px] lg:text-[48px]">
                            Connected Beyond Campuses.<span className="font-bold italic">Impacting the World</span>
                        </motion.h2>

                        <motion.p variants={fadeUp} className="mt-4 text-sm text-white/90 lg:text-[16px]">
                            At AIMS IBS, our commitment to career success doesn't end at graduation—it expands across continents.
                        </motion.p>

                        <motion.p
                            variants={fadeUp}
                            className="mt-4 max-w-[600px] text-sm leading-relaxed text-white/90 lg:text-[16px] lg:leading-[1.7]"
                        >
                            Our alumni have built careers in over 27 Indian cities and 15 countries, representing a thriving global network that supports, mentors, and inspires.
                        </motion.p>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}
