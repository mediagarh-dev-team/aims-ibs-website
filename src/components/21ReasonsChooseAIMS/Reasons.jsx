import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';

/* ---------- JSON data: 21 reasons ---------- */
const REASONS = [
  {
    title: 'Certificate Courses from Harvard Business Publishing Education.',
    img: 'images/why-aims-ibs/reasons-img-1.webp',
  },
  { title: 'Certificate Course from IIM–Calcutta & MakeIntern.', img: 'images/why-aims-ibs/reasons-img-2.webp' },
  { title: 'First of its kind Industry Integrated Program.', img: 'images/why-aims-ibs/reasons-img-3.webp' },
  { title: 'Roots to Fruits – Unique Induction Program.', img: 'images/why-aims-ibs/reasons-img-4.webp' },
  { title: 'Innovative Pedagogy with 70% Practical Training approach.', img: 'images/why-aims-ibs/reasons-img-5.webp' },
  { title: 'Our Unique SWOT Analysis & Psychometric Assessments.', img: 'images/why-aims-ibs/reasons-img-6.webp' },
  { title: 'Mentoring by Industry Experts.', img: 'images/why-aims-ibs/reasons-img-7.webp' },
  { title: 'Campus to Corporate Program (C2C).', img: 'images/why-aims-ibs/reasons-img-8.webp' },
  { title: 'Intense Live and Capstone Projects.', img: 'images/why-aims-ibs/reasons-img-9.webp' },
  { title: 'Dual Specialisation with 360° Training Approach.', img: 'images/why-aims-ibs/reasons-img-10.webp' },
  {
    title: 'Employability Assessment, Pre Placement, JD Analysis & Soft Skills training.',
    img: 'images/why-aims-ibs/reasons-img-11.webp',
  },
  { title: 'Focus on Education 4.0 & Industry 4.0 requirements.', img: 'images/why-aims-ibs/reasons-img-12.webp' },
  { title: 'Industry Expert Sessions – Corporate Connect Series.', img: 'images/why-aims-ibs/reasons-img-13.webp' },
  { title: 'Global Elite 5P Program & Global Certificate Program.', img: 'images/why-aims-ibs/reasons-img-14.webp' },
  { title: '100% Placement (An Opportunity to work and study).', img: 'images/why-aims-ibs/reasons-img-15.webp' },
  { title: 'Strong Alumni Network Working in 16 Countries.', img: 'images/why-aims-ibs/reasons-img-16.webp' },
  { title: 'Annual Events & Event of the Month.', img: 'images/why-aims-ibs/reasons-img-17.webp' },
  {
    title: 'International Internships, Industry Visits & Exchange Programs.',
    img: 'images/why-aims-ibs/reasons-img-18.webp',
  },
  {
    title: 'Scholarship and Special Recognition to Meritorious Students.',
    img: 'images/why-aims-ibs/reasons-img-19.webp',
  },
  { title: 'Program with Best Return On Investment.', img: 'images/why-aims-ibs/reasons-img-20.webp' },
  { title: 'Faculty of National & International Repute.', img: 'images/why-aims-ibs/reasons-img-21.webp' },
];

/* ---------- Animations ---------- */
const ease = 'easeOut';
const headStagger = stagger(0.12);
const headViewport = { once: true, amount: 0.5 };

const lineDraw = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.9, ease: 'easeInOut' } },
};

// Each card animates when it reaches the screen; the delay depends on its column
const cardIn = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (col) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease, delay: col * 0.12 },
  }),
};
const cardViewport = { once: true, amount: 0.25 };

export default function Reasons() {
  return (
    <section className="relative overflow-hidden bg-white py-12 lg:pb-[100px] lg:pt-[95px]">
      {/* Top-right shape image (add reasons-shap.webp) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease }}
        className="pointer-events-none absolute right-0 top-0 h-[70px] w-12 bg-[url('/images/about-us/bg-shap-5.webp')] bg-contain bg-right-top bg-no-repeat md:h-[100px] md:w-[67px] lg:h-[167px] lg:w-[108px]"
      />

      {/* Bottom-left pink square */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease }}
        className="absolute bottom-0 left-0 size-8 origin-bottom-left bg-[#F0668F] lg:size-[45px]"
      />

      <div className="custom-container relative">
        {/* Heading + thin line */}
        <motion.div variants={headStagger} initial="hidden" whileInView="visible" viewport={headViewport}>
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-[44px] lg:leading-tight">
            <span className="font-light">21 </span>
            <span className="font-semibold italic">Reasons:</span>
          </motion.h2>
          <motion.span variants={lineDraw} className="mt-3 block h-px origin-left bg-black/10" />
        </motion.div>

        {/* 21 cards */}
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-10 lg:grid-cols-3 lg:gap-x-[22px] lg:gap-y-[22px]">
          {REASONS.map((r, i) => (
            <motion.li
              key={r.img}
              custom={i % 3}
              variants={cardIn}
              initial="hidden"
              whileInView="visible"
              viewport={cardViewport}
            >
              {/* Frame image with 10px padding */}
              <article className="group relative aspect-[400/252] bg-[#B8A9F0] bg-[url('/images/why-aims-ibs/card-bg-img.webp')] bg-[length:100%_100%] bg-no-repeat p-2.5 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(124,107,224,0.35)]">
                {/* Photo inside the frame */}
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src={process.env.IMG_PATH + r.img}
                    alt={r.title || `Reason ${i + 1}`}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    quality={100}
                    unoptimized
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Caption in the middle of the photo */}
                  {r.title && (
                    <div className="absolute inset-0 grid place-items-center p-3">
                      <p className=" bg-white px-2 py-2 text-center text-[11px] font-light leading-[tight] text-black transition-colors duration-300 group-hover:bg-brand-orange group-hover:text-white sm:text-[11px] lg:py-2.5 lg:text-[12px]">
                        {r.title}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
