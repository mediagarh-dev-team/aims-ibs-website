import { useState, useRef } from 'react';
import Image from 'next/image';
import { AlignLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';

/* ---------- JSON data ---------- */
// Tabs and their counts are built from `category` automatically.
const DOCS = [
  {
    id: 1,
    category: 'NOC',
    title: 'NOC 1 – GOK Change of Name',
    img: 'images/accreditations/quality-sheet-img-1.webp',
    href: '/documents/noc-1-gok-change-of-name.pdf',
  },
  {
    id: 2,
    category: 'Approval Order',
    title: 'GOK Approval Order MBA BBA 2017-18',
    img: 'images/accreditations/quality-sheet-img-2.webp',
    href: '/documents/gok-approval-order-mba-bba-2017-18.pdf',
  },
  {
    id: 3,
    category: 'Affiliation',
    title: 'MBA Affiliation Copy',
    img: 'images/accreditations/quality-sheet-img-3.webp',
    href: '/documents/mba-affiliation-copy.pdf',
  },
  {
    id: 4,
    category: 'NOC',
    title: 'NOC 1 GOK Change of Name',
    img: 'images/accreditations/quality-sheet-img-4.webp',
    href: '/documents/noc-1-gok-change-of-name-2.pdf',
  },
  {
    id: 5,
    category: 'NOC',
    title: 'NOC 2 GOK Change of Name',
    img: 'images/accreditations/quality-sheet-img-5.webp',
    href: '/documents/noc-2-gok-change-of-name.pdf',
  },
];

const CATEGORIES = [...new Set(DOCS.map((d) => d.category))];

/* ---------- Animations ---------- */
const ease = 'easeOut';
const headStagger = stagger(0.12);
const headViewport = { once: true, amount: 0.3 };
const cardViewport = { once: true, amount: 0.2 };

// Card rises in (the delay depends on its column), then its parts follow
const cardIn = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease, delay: (i % 3) * 0.1, when: 'beforeChildren', staggerChildren: 0.1 },
  }),
};
const tagIn = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease } },
};
// The document page slides up from the bottom of the image box
const docIn = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export default function QualityCredibility() {
  const [active, setActive] = useState('All');
  const tabsRef = useRef(null);

  const tabs = [
    { label: 'All', count: DOCS.length },
    ...CATEGORIES.map((c) => ({ label: c, count: DOCS.filter((d) => d.category === c).length })),
  ];
  const visible = active === 'All' ? DOCS : DOCS.filter((d) => d.category === active);

  return (
    <section className="relative overflow-hidden bg-white py-12 lg:pb-[100px] lg:pt-[100px]">
      {/* Bottom-left cyan square */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease }}
        className="absolute bottom-0 left-0 size-8 origin-bottom-left bg-[#0EA5E9] lg:size-[50px]"
      />

      <div className="custom-container">
        {/* Heading, text and tabs */}
        <motion.div variants={headStagger} initial="hidden" whileInView="visible" viewport={headViewport}>
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-[44px] lg:leading-tight">
            <span className="font-light">Assurance of </span>
            <span className="font-semibold italic">Quality and Credibility</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-[1050px] text-sm leading-relaxed text-black/70 sm:text-base lg:mt-5 lg:text-[17px] lg:leading-[1.8]"
          >
            AIMS IBS is approved by the All India Council for Technical Education (AICTE), Government of India, ensuring
            that our programs meet the highest standards of quality, relevance, and compliance. Our institution operates
            within the frameworks and guidelines set by regulatory authorities, giving students the confidence of a
            recognized and credible education.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-6 flex flex-col gap-4 lg:mt-[62px] lg:flex-row lg:items-center lg:justify-between"
          >
            <div
              ref={tabsRef}
              className="flex gap-2 overflow-x-auto lg:gap-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {tabs.map((t) => {
                const isActive = active === t.label;
                return (
                  <button
                    key={t.label}
                    type="button"
                    aria-pressed={isActive}
                    onClick={(e) => {
                      setActive(t.label);
                      e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                    }}
                    className={`shrink-0 border px-4 py-2.5 text-sm font-medium transition-all duration-300 lg:px-5 lg:py-3 lg:text-[15px] ${
                      isActive
                        ? 'border-[#43358F] bg-[#43358F] text-white shadow-[0_8px_20px_rgba(67,53,143,0.3)]'
                        : 'border-[#43358F]/70 bg-white text-black hover:-translate-y-0.5 hover:bg-[#EDEBFA]'
                    }`}
                  >
                    {t.label}
                    <span className="ml-2 text-[11px] tabular-nums opacity-60 lg:text-xs">{t.count}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-black/50 lg:text-sm">
              Showing {visible.length} of {DOCS.length} documents
            </p>
          </motion.div>
        </motion.div>

        {/* Cards (the grid re-mounts when the tab changes, so the cards animate in again) */}
        <ul key={active} className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-[38px] lg:grid-cols-3 lg:gap-8">
          {visible.map((doc, i) => (
            <motion.li
              key={doc.id}
              custom={i}
              variants={cardIn}
              initial="hidden"
              whileInView="visible"
              viewport={cardViewport}
            >
              <article className="group relative flex h-full flex-col border border-[#6C5CD4] bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(67,53,143,0.22)]">
                {/* Image box: purple bg image + the document image at the bottom center */}
                <div className="relative aspect-[405/240] overflow-hidden bg-[#4B3A9E] bg-[url('/images/quality/doc-bg.webp')] bg-cover bg-center">
                  <motion.span
                    variants={tagIn}
                    className="absolute left-3 top-3 z-10 bg-white px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#43358F] lg:left-[17px] lg:top-[18px] lg:py-[5px] lg:text-[11px]"
                  >
                    {doc.category}
                  </motion.span>

                  <div className="absolute bottom-0 left-[25%] h-[84%] w-1/2">
                    <motion.div variants={docIn} className="relative h-full w-full">
                      <div className="relative h-full w-full transition-transform duration-500 ease-out">
                        <Image
                          src={process.env.IMG_PATH + doc.img}
                          alt={doc.title}
                          fill
                          sizes="(min-width: 1024px) 200px, 40vw"
                          quality={100}
                          unoptimized
                          className="object-contain object-bottom"
                        />
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Body */}
                <div className="px-5 pb-6 pt-5 lg:px-[25px] lg:pb-[26px] lg:pt-[27px]">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center bg-[#EDEBFA] text-[#43358F] lg:size-[27px]">
                      <AlignLeft className="size-3.5 lg:size-4" />
                    </span>
                    <h3 className="text-lg font-medium leading-snug text-black lg:text-xl">{doc.title}</h3>
                  </div>

                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm text-[#43358F] underline underline-offset-4 after:absolute after:inset-0 lg:mt-[14px] lg:text-[17px]"
                  >
                    View Full Document
                    <ArrowRight className="size-4 text-brand-orange transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
