import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';

/* No static fallback — groups, years and images come only from the DB.
   Year tabs without a single usable image are dropped, and groups without
   a single usable year are dropped too. The section hides itself when
   nothing managed remains. */

// Lilac corner shapes tucked behind the gallery corner (images; positions follow the design)
const CORNER_CLS = {
  topRight:
    "bg-[url('/images/home/shap-right.webp')] bg-right-top -right-2 -top-2 size-9 md:-right-5 md:-top-5 md:size-14 xl:-right-8 xl:-top-10 xl:size-20 2xl:-right-[69px] 2xl:-top-[62px] 2xl:size-[100px]",
  bottomLeft:
    "bg-[url('/images/home/shap-left.webp')] bg-left-bottom -bottom-2 -left-2 size-9 md:-bottom-5 md:-left-5 md:size-14 xl:-bottom-10 xl:-left-8 xl:size-20 2xl:-bottom-[67px] 2xl:-left-[71px] 2xl:size-[100px]",
};

/* ---------- Animations ---------- */
const ease = 'easeOut';
const headStagger = stagger(0.12);
const groupStagger = stagger(0.12);
const tileViewport = { once: true, amount: 0.15 };

const cornerIn = {
  topRight: {
    hidden: { opacity: 0, x: 40, y: -40 },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.8, ease, delay: 0.3 } },
  },
  bottomLeft: {
    hidden: { opacity: 0, x: -40, y: 40 },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.8, ease, delay: 0.3 } },
  },
};
// Tiles rise in; the delay depends on the column so each row cascades left to right
const tileIn = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (col) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease, delay: col * 0.08 },
  }),
};

/** Map DB groups to render shape, dropping empty years / groups */
function buildGroups(data) {
  return (data?.groups || [])
    .map((g, gi) => ({
      id: g.id || `group-${gi}`,
      lead: g.lead || '',
      bold: g.bold || '',
      defaultYear: g.defaultYear || '',
      corner: gi % 2 === 0 ? 'topRight' : 'bottomLeft',
      years: (g.years || [])
        .map((y) => ({
          id: y.id || '',
          label: y.label || y.id || '',
          images: (y.images || []).filter((im) => im?.url).map((im) => ({ src: im.url, alt: im.alt || '' })),
        }))
        .filter((y) => y.id && y.images.length > 0),
    }))
    .filter((g) => g.years.length > 0);
}

export default function GlobalExchange({ data = null }) {
  const headingLight = data?.headingLight || '';
  const headingBold = data?.headingBold || '';
  const subtext = data?.subtext || '';

  const GROUPS = buildGroups(data);

  // Nothing managed — the whole section stays hidden
  if (!GROUPS.length && !headingLight && !headingBold) return null;

  // Selected year of each group
  const [active, setActive] = useState(() =>
    Object.fromEntries(GROUPS.map((g) => [g.id, g.defaultYear || g.years[0]?.id])),
  );

  return (
    <section className="relative overflow-hidden bg-white bg-[url('/images/gallery/global-journery-grid.svg')] bg-cover bg-top py-12 lg:pb-[150px] lg:pt-[78px]">
      <div className="custom-container">
        {/* Heading */}
        <motion.div
          variants={headStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          {(headingLight || headingBold) && (
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-5xl lg:leading-tight">
              <span className="font-light">{headingLight}</span>
              <span className="font-semibold italic">{headingBold}</span>
            </motion.h2>
          )}
          {subtext && (
            <motion.p variants={fadeUp} className="mt-3 text-sm text-black/70 lg:mt-4 lg:text-base">
              {subtext}
            </motion.p>
          )}
        </motion.div>

        {/* Two groups, each with its own year tabs */}
        <div className="mt-10 space-y-16 lg:mt-[75px] lg:space-y-[138px]">
          {GROUPS.map((g) => {
            const year = g.years.find((y) => y.id === active[g.id]) ?? g.years[0];

            return (
              <motion.div
                key={g.id}
                variants={groupStagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
              >
                <motion.h3 variants={fadeUp} className="text-2xl sm:text-3xl lg:text-[30px] lg:leading-tight">
                  <span className="font-light">{g.lead}</span>
                  <span className="font-semibold italic">{g.bold}</span>
                </motion.h3>

                {/* Year tabs */}
                <motion.div
                  variants={fadeUp}
                  role="tablist"
                  aria-label={`${g.lead}${g.bold} years`}
                  className="mt-4 flex flex-wrap gap-2 lg:mt-[30px] lg:gap-3"
                >
                  {g.years.map((y) => {
                    const on = y.id === year.id;
                    return (
                      <button
                        key={y.id}
                        type="button"
                        role="tab"
                        aria-selected={on}
                        onClick={() => setActive((prev) => ({ ...prev, [g.id]: y.id }))}
                        className={`relative h-10 border px-4 text-xs font-semibold transition-colors duration-300 lg:h-12 lg:min-w-[150px] lg:text-sm ${
                          on
                            ? 'border-brand-orange text-white'
                            : 'border-[#CFD8F3] bg-white text-black hover:border-brand-orange hover:text-brand-orange'
                        }`}
                      >
                        {/* Orange background slides to the selected year */}
                        {on && (
                          <motion.span
                            layoutId={`year-tab-${g.id}`}
                            transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                            className="absolute inset-0 bg-brand-orange"
                          />
                        )}
                        <span className="relative">{y.label}</span>
                      </button>
                    );
                  })}
                </motion.div>

                {/* Gallery + the lilac corner shape behind it */}
                <div className="relative mt-5 lg:mt-[41px]">
                  <motion.div
                    aria-hidden="true"
                    variants={cornerIn[g.corner]}
                    className={`pointer-events-none absolute z-0 bg-contain bg-no-repeat ${CORNER_CLS[g.corner]}`}
                  />

                  {/* The grid re-mounts when the year changes, so the photos animate in again */}
                  <ul
                    key={`${g.id}-${year.id}`}
                    className="relative z-10 grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-[23px]"
                  >
                    {year.images.map((im, i) => (
                      <motion.li
                        key={im.src}
                        custom={i % 4}
                        variants={tileIn}
                        initial="hidden"
                        whileInView="visible"
                        viewport={tileViewport}
                      >
                        <div className="group relative aspect-[131/107] overflow-hidden border border-black/10 bg-[#EEF0F8] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(67,53,143,0.25)]">
                          <Image
                            src={im.src.startsWith('http') ? im.src : process.env.IMG_PATH + im.src}
                            alt={im.alt || `${g.lead}${g.bold} ${year.label}, photo ${i + 1}`}
                            fill
                            sizes="(min-width: 1024px) 302px, (min-width: 768px) 25vw, 50vw"
                            quality={100}
                            unoptimized
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                          />
                          {/* Hover tint */}
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 bg-[#43358F]/0 transition-colors duration-300 group-hover:bg-[#43358F]/20"
                          />
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
