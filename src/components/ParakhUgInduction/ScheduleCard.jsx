import Image from 'next/image';
import { motion } from 'framer-motion';

const ease = 'easeOut';

// Card rises in (delay by column), then its parts follow one after another
const cardIn = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: (col) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease, delay: col * 0.1, when: 'beforeChildren', staggerChildren: 0.08 },
  }),
};
const tagIn = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease } },
};
const textIn = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

/**
 * Props
 * tag   : small white label on the photo (e.g. "Day 1", "BCA")
 * title : card title (shown in capitals)
 * sub   : line under the title (speaker, time, dates)
 * img   : photo path, relative to process.env.IMG_PATH
 * col   : column number (0, 1, 2) used to delay the animation so a row cascades left to right
 */
export default function ScheduleCard({ tag, title, sub, img, col = 0 }) {
  return (
    <motion.li
      custom={col}
      variants={cardIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <article className="group relative flex h-full flex-col overflow-hidden bg-[linear-gradient(127deg,#7A55E0_0%,#43358F_71.43%)] p-4 pb-8 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_22px_45px_rgba(67,53,143,0.4)] lg:aspect-[266/277] lg:p-[17px]">
        {/* Photo with the tag */}
        <div className="relative aspect-[244/157] w-full shrink-0 overflow-hidden bg-black/20">
          <Image
            src={process.env.IMG_PATH + img}
            alt={`${tag}: ${title}`}
            fill
            sizes="(min-width: 1024px) 372px, (min-width: 640px) 50vw, 100vw"
            quality={100}
            unoptimized
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />

          <motion.span
            variants={tagIn}
            className="absolute left-2 top-2 z-10 bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#43358F] transition-colors duration-300 group-hover:bg-brand-orange group-hover:text-white lg:left-3 lg:top-3 lg:px-2.5 lg:text-[11px]"
          >
            {tag}
          </motion.span>
        </div>

        <motion.h3
          variants={textIn}
          className="mt-4 text-base font-medium uppercase leading-snug text-white lg:mt-5 lg:text-xl"
        >
          {title}
        </motion.h3>
        <motion.p variants={textIn} className="mt-1.5 text-xs leading-snug text-white/70 lg:mt-2 lg:text-[15px]">
          {sub}
        </motion.p>

        {/* Orange line grows along the bottom on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-brand-orange transition-transform duration-500 ease-out group-hover:scale-x-100"
        />
      </article>
    </motion.li>
  );
}
