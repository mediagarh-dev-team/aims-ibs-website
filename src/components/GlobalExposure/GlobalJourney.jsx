import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeLeft, fadeUp, stagger, viewport } from '@/_lib/motion';

const ease = 'easeOut';
const sectionStagger = stagger(0.15);

/* ---------- Animations ---------- */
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

export default function GlobalJourney({ data = null }) {
  const heading = data?.heading || '';
  const bodyText = data?.bodyText || '';
  const imgSrc = data?.image?.url
    ? data.image.url.startsWith('http')
      ? data.image.url
      : process.env.IMG_PATH + data.image.url
    : null;

  // Nothing managed yet — the whole section stays hidden
  if (!heading && !bodyText && !imgSrc) return null;

  return (
    <motion.section
      variants={sectionStagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="relative overflow-hidden bg-[#43358F] py-14 lg:py-[97px]"
    >
      {/* 3x3 boxes, top-left and top-right */}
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
        <div className="grid items-center gap-8 lg:grid-cols-[604fr_615fr] lg:gap-12">
          {/* Left: photo */}
          <motion.div
            variants={fadeLeft}
            className="group relative aspect-[262/143] w-full overflow-hidden border border-white/30"
          >
            {imgSrc ? (
              <Image
                src={imgSrc}
                alt={data?.image?.alt || 'AIMS IBS students on the Global Exposure Trip'}
                fill
                sizes="(min-width: 1024px) 604px, 100vw"
                quality={100}
                unoptimized
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            ) : (
              <span aria-hidden="true" className="absolute inset-0 bg-white/10" />
            )}
          </motion.div>

          {/* Right: content */}
          <div>
            {heading && (
              <motion.h2
                variants={fadeUp}
                className="max-w-[500px] text-3xl font-light leading-[1.2] text-white sm:text-4xl lg:text-[40px]"
              >
                {heading}
              </motion.h2>
            )}

            {bodyText && (
              <motion.p variants={fadeUp} className="mt-4 text-sm leading-[1.75] text-white/90 sm:text-base lg:mt-5">
                {bodyText}
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
