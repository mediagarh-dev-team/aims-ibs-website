import { useEffect, useRef } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';
const ease = 'easeOut';

const POINTS = [
    { text: 'Real work experience, not just textbooks', color: 'bg-[#43358F]' },
    { text: 'Certifications that employers care about', color: 'bg-[#F5C400]' },
    { text: 'Mentors who listen and help you grow', color: 'bg-brand-orange' },
    { text: 'Full support until you get placed', color: 'bg-[#4CC9E8]' },
    { text: 'Learn from people who’ve been there, done that', color: 'bg-[#F4719A]' },
    { text: 'A global certificate that actually means something', color: 'bg-[#43358F]' },
];

const STATS = [
    { value: 2, suffix: '+', label: 'Year Full-Time Program' },
    { value: 9, suffix: '+', label: 'Industry Certifications' },
    { value: 263, suffix: '+', label: 'Hiring Partners' },
    { value: 12, suffix: '+', label: 'Industry Projects' },
    { value: 100, suffix: '%', label: 'Industry Projects' },
];

const listStagger = stagger(0.1);
const viewport = { once: true, amount: 0.2 };
// Decorative shapes
const boxesLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};
const boxesRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};
/* ---------- Pixel squares ---------- */
function Pixels({ className }) {
    // [column, row]
    const dots = [[1, 1], [2, 1], [3, 1], [2, 2], [3, 2], [4, 2]];
    return (
        <div aria-hidden="true" className={`pointer-events-none absolute grid grid-cols-4 gap-[5px] ${className}`}>
            {dots.map(([col, row], i) => (
                <motion.span
                    key={i}
                    className={`size-[6px] ${i % 2 ? 'bg-[#FF6A00]' : 'bg-[#FFB27D]'}`}
                    style={{ gridColumn: col, gridRow: row }}
                    animate={{ opacity: [1, 0.35, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }}
                />
            ))}
        </div>
    );
}

/* ---------- Count-up number ---------- */
function CountUp({ value }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.6 });
    const reduce = useReducedMotion();

    useEffect(() => {
        if (!inView) return;
        const controls = animate(0, value, {
            duration: reduce ? 0 : 1.6,
            ease: 'easeOut',
            onUpdate: (v) => {
                if (ref.current) ref.current.textContent = Math.round(v);
            },
        });
        return () => controls.stop();
    }, [inView, value, reduce]);

    return <span ref={ref}>0</span>;
}

export default function BeyondBSchools() {
    return (
        <section>
            {/* ---------- Top: points ---------- */}
            <div className="relative overflow-hidden bg-[#F4F3FB] py-12 md:py-16 lg:py-[80px]">
                {/* Bottom-right orange step shape */}
                <motion.div
                    aria-hidden="true"
                    variants={boxesRight}
                    className="pointer-events-none absolute right-4 top-4 h-5 w-11 bg-[url('/images/about-us/bg-shap-1.webp')] bg-contain bg-right bg-no-repeat md:right-8 md:h-7 md:w-16 lg:right-[2%] 3xl:right-[5%] 2xl:top-[71px] 2xl:h-9 2xl:w-21"
                />
                <motion.div
                    className="custom-container relative"
                    variants={listStagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                >
                    <motion.h2 variants={fadeUp} className="pr-10 text-3xl sm:text-4xl lg:text-[48px] lg:leading-tight">
                        <span className="font-light">Where We Go Beyond </span>
                        <span className="font-semibold italic">Traditional B-Schools</span>
                    </motion.h2>

                    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
                        {POINTS.map((p, i) => (
                            <motion.li key={p.text} variants={fadeUp}>
                                {/* hover andar wale div par, taaki framer-motion ke transform se clash na ho */}
                                <div className="group h-full border border-black/5 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#43358F]/40 hover:shadow-[0_16px_36px_rgba(67,53,143,0.14)] lg:min-h-[132px] lg:p-6">
                                    <div className="flex items-center gap-2">
                                        <span className={`size-2.5 transition-transform duration-500 group-hover:rotate-180 group-hover:scale-125 ${p.color}`} />
                                        <span className="text-xs font-semibold tracking-wider text-brand-orange">
                                            {String(i + 1).padStart(2, '0')}
                                        </span>
                                    </div>
                                    <p className="mt-4 max-w-[270px] text-[18px] font-medium leading-snug text-[#212121] lg:text-[20px]">{p.text}</p>
                                </div>
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>
            </div>

            {/* ---------- Bottom: stats ---------- */}
            <div className="relative overflow-hidden bg-[#43358F] pb-14 pt-16 text-white lg:pb-[70px] lg:pt-[80px]">
                <motion.div
                    aria-hidden="true"
                    variants={boxesLeft}
                    className="pointer-events-none absolute left-4 top-4 h-5 w-11 bg-[url('/images/about-us/bg-shap-3.webp')] bg-contain bg-left bg-no-repeat md:left-8 md:h-7 md:w-16 lg:left-[2%] 3xl:left-[5%] 2xl:top-[40px] 2xl:h-9 2xl:w-18"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 bottom-0 h-[50px] w-[55px] bg-[url('/images/why-aims-ibs/Group158.webp')] bg-contain bg-right-top bg-no-repeat md:h-[65px] md:w-[72px] lg:h-[82px] lg:w-[90px]"
                />
                <motion.dl
                    className="custom-container relative grid grid-cols-2 gap-y-10 md:grid-cols-3 lg:grid-cols-5 lg:gap-y-0"
                    variants={listStagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                >
                    {STATS.map((s, i) => (
                        <motion.div
                            key={i}
                            variants={fadeUp}
                            className="flex flex-col-reverse justify-end px-2 last:col-span-2 md:last:col-span-1 lg:border-l lg:border-white/15 lg:px-6 lg:first:border-l-0 lg:first:pl-0"
                        >
                            <dt className="mt-2 text-xs text-[#FFFFFFD9] lg:text-sm">{s.label}</dt>
                            <dd className="text-4xl font-bold leading-none lg:text-[48px]">
                                <CountUp value={s.value} />
                                <span className="text-brand-orange">{s.suffix}</span>
                            </dd>
                        </motion.div>
                    ))}
                </motion.dl>
            </div>
        </section>
    );
}