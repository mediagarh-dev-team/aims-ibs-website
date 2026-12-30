import { motion } from 'framer-motion';
import { fadeUp, stagger, viewport } from '@/_lib/motion';

/* ---------- Animations ---------- */
const ease = 'easeOut';
const sectionStagger = stagger(0.12);
const gridStagger = stagger(0.12);

const shapeIn = {
  hidden: { opacity: 0, y: -50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};
const cardIn = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease, when: 'beforeChildren', staggerChildren: 0.08 },
  },
};
const numberIn = {
  hidden: { opacity: 0, y: -16, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease } },
};
const textIn = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

export default function KeyObjectives({ data }) {
  if (!data || !data.items || data.items.length === 0) return null;

  const { headingLight = 'Key Objectives &', headingBold = 'Student Takeaways', items } = data;

  return (
    <motion.section
      variants={sectionStagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="relative overflow-hidden bg-white py-12 lg:pb-[120px] lg:pt-[105px]"
    >
      {/* Top-right orange stair shape */}
      <motion.div
        aria-hidden="true"
        variants={shapeIn}
        className="pointer-events-none absolute right-0 top-0 h-[50px] w-[72px] bg-brand-orange [clip-path:polygon(0_0,100%_0,100%_100%,68%_100%,68%_50%,0_50%)] md:h-[70px] md:w-[100px] lg:h-[100px] lg:w-[145px]"
      />

      <div className="custom-container">
        <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-[46px] lg:leading-tight">
          <span className="font-light">{headingLight} </span>
          <span className="font-semibold italic">{headingBold}</span>
        </motion.h2>

        <motion.ul
          variants={gridStagger}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-[61px] lg:grid-cols-4 lg:gap-6"
        >
          {items.map((o) => (
            <motion.li key={o.no + o.title} variants={cardIn}>
              <article className="group relative flex h-full flex-col overflow-hidden bg-[linear-gradient(127deg,#7A55E0_0%,#43358F_71.43%)] p-6 text-white transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_22px_45px_rgba(67,53,143,0.4)] lg:min-h-[340px] lg:px-8 lg:pb-8 lg:pt-9">
                <motion.span
                  variants={numberIn}
                  className="origin-right self-end text-4xl font-light leading-none transition-transform duration-500 group-hover:scale-110 lg:text-[44px]"
                >
                  {o.no}
                </motion.span>

                <motion.h3
                  variants={textIn}
                  className="mt-5 text-lg font-semibold leading-snug lg:mt-[29px] lg:text-[21px]"
                >
                  {o.title}
                </motion.h3>
                <motion.p variants={textIn} className="mt-3 text-sm leading-[1.7] text-white/80 lg:mt-4 lg:text-[15px]">
                  {o.desc}
                </motion.p>

                {/* Orange line grows along the bottom on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-brand-orange transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
              </article>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.section>
  );
}
