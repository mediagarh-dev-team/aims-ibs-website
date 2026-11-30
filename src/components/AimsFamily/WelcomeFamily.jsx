import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeLeft, fadeUp, stagger, viewport } from '@/_lib/motion';

const ease = 'easeOut';
const sectionStagger = stagger(0.2);
const textStagger = stagger(0.15);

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

/* Default fallbacks (shown until DB data is loaded or if section is empty) */
const DEFAULTS = {
  headingLight: 'Welcome to the',
  headingBold: 'AIMS IBS Family',
  subtext: 'Your goals have a home. And it starts right here.',
  bodyText: `At AIMS IBS, we see more than just students, we see futures taking shape.\nWith industry-integrated programs, hands-on learning, and mentors who truly care, we\u2019re here to turn your potential into performance. Our alumni thrive in top MNCs across the globe, and you could be next.\nThis isn\u2019t just about education, it\u2019s about transformation. About helping you grow, lead, and belong.\nStep in with ambition. Step out with direction.`,
  image: { url: '', publicId: '', alt: 'AIMS IBS campus and faculty' },
};

export default function WelcomeFamily({ data }) {
  const d = { ...DEFAULTS, ...data };
  const imgSrc = d.image?.url
    ? d.image.url.startsWith('http')
      ? d.image.url
      : process.env.IMG_PATH + d.image.url
    : process.env.IMG_PATH + 'images/about-us/family-img.webp';

  return (
    <motion.section
      variants={sectionStagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="relative overflow-hidden bg-[#43358F] py-14 lg:py-[73px]"
    >
      {/* Decorative shapes */}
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
      <motion.div
        aria-hidden="true"
        variants={shapeBottom}
        className="pointer-events-none absolute bottom-0 right-0 aspect-[82/52] w-[90px] bg-[url('/images/about-us/bg-shap-2.webp')] bg-contain bg-right-bottom bg-no-repeat sm:w-[110px] lg:w-[150px]"
      />

      <div className="custom-container relative">
        <div className="grid items-center gap-8 md:grid-cols-[42%_1fr] md:gap-10 xl:grid-cols-[524px_1fr] xl:gap-[126px]">
          {/* Left: image */}
          <motion.div variants={fadeLeft} className="group relative aspect-[524/538] w-full overflow-hidden">
            <Image
              src={imgSrc}
              alt={d.image?.alt || 'AIMS IBS campus and faculty'}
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
              <span className="block font-light">{d.headingLight}</span>
              <span className="block font-semibold italic">{d.headingBold}</span>
            </motion.h2>

            {d.subtext && (
              <motion.p variants={fadeUp} className="mt-4 text-sm text-white/90 lg:text-[16px]">
                {d.subtext}
              </motion.p>
            )}

            {d.bodyText && (
              <motion.div
                variants={fadeUp}
                className="mt-6 max-w-[600px] space-y-3 text-sm leading-relaxed text-white/90 lg:text-[16px] lg:leading-[1.7]"
              >
                {d.bodyText
                  .split('\n')
                  .filter(Boolean)
                  .map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
