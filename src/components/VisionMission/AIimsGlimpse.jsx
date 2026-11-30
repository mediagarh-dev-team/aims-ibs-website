import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeLeft, fadeUp, stagger, viewport } from '@/_lib/motion';

const ease = 'easeOut';

const sectionStagger = stagger(0.2);
const textStagger = stagger(0.15);

const squareVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.45, ease: "backOut", delay: 0.3 },
    },
};
export default function AIimsGlimpse() {
    return (
        <motion.section
            variants={sectionStagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative overflow-hidden bg-[#43358F] py-14 lg:py-[73px]"
        >
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-8 w-16 lg:h-[50px] lg:w-[100px]"
            >
                <motion.span
                    variants={squareVariants}
                    className="block h-full w-full origin-top-right bg-[#9080EE]"
                />
            </motion.div>
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-16 w-8 lg:h-[100px] lg:w-[50px]"
            >
                <motion.span
                    variants={squareVariants}
                    className="block h-full w-full origin-top-right bg-[#9080EE]"
                />
            </motion.div>
            <span className="absolute left-0 bottom-0 h-[40px] w-[40px] bg-[#F0C300]" />
            <div className="custom-container relative">
                <div className="grid items-center gap-8 md:grid-cols-[42%_1fr] md:gap-10 xl:grid-cols-[524px_1fr] xl:gap-[126px]">
                    {/* Left: image (add your own) */}
                    <motion.div variants={fadeLeft} className="group relative aspect-[524/538] w-full overflow-hidden">
                        <Image
                            src={process.env.IMG_PATH + 'images/vission-mission/Rectangle_3466940.webp'}
                            alt="AIMS IBS campus and faculty"
                            fill
                            sizes="(min-width: 1280px) 524px, (min-width: 768px) 42vw, 100vw"
                            quality={100}
                            unoptimized
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                    </motion.div>

                    {/* Right: content */}
                    <motion.div variants={textStagger}>
                        <motion.h2 variants={fadeUp} className="text-[28px] leading-tight text-white sm:text-[32px] lg:text-[48px]">
                            <span className="block font-light">AIMS IBS  <span className="font-semibold italic"> GLIMPSE</span> </span>
                        </motion.h2>

                        <motion.p variants={fadeUp} className="mt-4 text-sm text-white/90 lg:text-[16px]">
                            Situated in one of the most picturesque locations in the Silicon City of India. AIMS jas is a top ranked B School
                            and an ideal destination for students who are aspiring
                            for a dynamic multi-disciplinary career approach.
                        </motion.p>
                        <motion.p variants={fadeUp} className="mt-3 text-sm text-white/90 lg:text-[16px]">
                            Being a well-known name in ,the education sector,
                            it has established itself as one of the top MBA colleges
                            in Bangalore. The institution has been an intellectual destination for inspired students who are ready to put
                            constant effort and create a niche in the making of
                            their Dream Tomorrow.
                        </motion.p>
                        <motion.p variants={fadeUp} className="mt-3 text-sm text-white/90 lg:text-[16px]">
                            The college offers Undergraduate and Post Graduate
                            Courses. Industry Integrated MBA programme creates
                            a bridge ot knowledge required by the changing needs
                            in industry today. At AIMS IBS, the focus goes beyond
                            education. AIMS IBS endeavours to prepare students
                            for life ingraining in them the psyche ot the eternal
                            student - the student who is ever a learner. driven
                            by a thirst for knowledge; a passion to excel and
                            ignited with the desire to achieve success in life.
                            AIMS IBS is the first and only. institute offering a flagship Industry Integrated programme where
                            students accelerate their career to great success.
                        </motion.p>

                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}
