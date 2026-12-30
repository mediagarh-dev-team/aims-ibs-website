import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeUp, stagger, viewport } from '@/_lib/motion';

/* ---------- Animations ---------- */
const ease = 'easeOut';
const sectionStagger = stagger(0.12);
const gridStagger = stagger(0.12);

const squarePop = {
  hidden: { opacity: 0, scale: 0 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease, delay: 0.4 } },
};
const cardIn = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease, when: 'beforeChildren', staggerChildren: 0.08 },
  },
};
const photoIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease } },
};
const textIn = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

export default function MentorPanel({ data }) {
  if (!data || !data.mentors || data.mentors.length === 0) return null;

  const { headingLight = 'Our Distinguished', headingBold = 'Industry Mentor Panel', mentors } = data;

  return (
    <motion.section
      variants={sectionStagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="relative overflow-hidden bg-[#43358F] py-12 lg:pb-[97px] lg:pt-[100px]"
    >
      {/* Bottom-left pink square */}
      <motion.span
        aria-hidden="true"
        variants={squarePop}
        className="absolute bottom-0 left-0 size-8 origin-bottom-left bg-[#F0668F] lg:size-[46px]"
      />

      <div className="custom-container">
        <motion.h2 variants={fadeUp} className="text-3xl text-white sm:text-4xl lg:text-[46px] lg:leading-tight">
          <span className="font-light">{headingLight} </span>
          <span className="font-semibold italic">{headingBold}</span>
        </motion.h2>

        <motion.ul
          variants={gridStagger}
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:mt-[56px] lg:grid-cols-4 lg:gap-6 xl:gap-10 2xl:gap-[55px]"
        >
          {mentors.map((m) => (
            <motion.li key={m.name + m.role} variants={cardIn} className="mx-auto w-full max-w-[340px] sm:max-w-none">
              <article className="group h-full bg-[#E8DDF5] bg-[url('/images/centres-of-excellence/card-bg.svg')] bg-[length:100%_100%] bg-no-repeat p-2.5 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(0,0,0,0.4)] lg:min-h-[551px] lg:p-3">
                <div className="flex h-full flex-col bg-white">
                  {/* Shape + mentor photo */}
                  <div className="relative aspect-[176/160] w-full">
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 aspect-[176/132] bg-[url('/images/centres-of-excellence/image-bg-shap.svg')] bg-contain bg-top bg-no-repeat transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <motion.div
                      variants={photoIn}
                      className="absolute left-[5.5%] top-[3.4%] aspect-square w-[89%] overflow-hidden"
                    >
                      {m.image?.url ? (
                        <Image
                          src={m.image.url}
                          alt={m.image.alt || m.name}
                          fill
                          sizes="(min-width: 1024px) 250px, 300px"
                          quality={100}
                          unoptimized
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                      ) : (
                        /* Placeholder when no image uploaded yet */
                        <div className="flex size-full items-center justify-center bg-[#E8DDF5] text-4xl text-[#43358F]/30">
                          👤
                        </div>
                      )}
                    </motion.div>
                  </div>

                  {/* Details */}
                  <div className="flex flex-1 flex-col px-4 pb-5 pt-5 lg:px-[15px] lg:pb-[22px] lg:pt-[26px]">
                    <motion.h3
                      variants={textIn}
                      className="text-[17px] font-semibold leading-snug text-black transition-colors duration-300 group-hover:text-[#43358F] lg:text-lg"
                    >
                      {m.name}
                    </motion.h3>
                    <motion.p variants={textIn} className="mt-3 text-sm leading-snug text-black/70 lg:mt-4">
                      {m.role}
                    </motion.p>
                    <motion.p
                      variants={textIn}
                      className="mt-3 text-[11px] font-bold uppercase leading-snug text-brand-orange lg:mt-4"
                    >
                      {m.area}
                    </motion.p>

                    <motion.a
                      variants={textIn}
                      href={m.linkedin || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link mt-auto inline-flex items-center gap-1.5 pt-6 text-sm text-[#43358F] transition-colors hover:text-brand-orange"
                    >
                      LinkedIn Profile
                      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                    </motion.a>
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.section>
  );
}
