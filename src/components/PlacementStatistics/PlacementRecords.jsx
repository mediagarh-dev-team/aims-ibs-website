import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';
import BottomLeftSquare from '../Common/BottomLeftSquare';

const BATCHES = [
  { id: '2022-24', title: '2022–2024 Batch', records: 133, pdf: '/pdfs/2022-24.pdf', latest: true },
  { id: '2021-23', title: '2021–2023 Batch', records: 128, pdf: '/pdfs/2021-23.pdf' },
  { id: '2020-22', title: '2020–2022 Batch', records: 76, pdf: '/pdfs/2020-22.pdf' },
  { id: '2019-21', title: '2019–2021 Batch', records: 104, pdf: '/pdfs/2019-21.pdf' },
  { id: '2018-20', title: '2018–2020 Batch', records: 104, pdf: '/pdfs/2018-20.pdf' },
];

const sectionStagger = stagger(0.12);
const cardsStagger = stagger(0.1);

/* ---------- Icons ---------- */
const Icon = ({ d, className = 'size-4' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d={d} />
  </svg>
);
const ICONS = {
  download: 'M12 3v12m0 0l-5-5m5 5l5-5M4 21h16',
  external: 'M14 4h6v6m0-6l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
};

/* ---------- Document illustration ---------- */
function DocPreview() {
  return (
    <img
      src="/images/why-aims-ibs/Sheet.webp"
      alt=""
      aria-hidden="true"
      className="absolute left-[20%] top-[6%] h-[100%] w-[60%] translate-y-[10%] rotate-6 object-contain object-top drop-shadow-[0_12px_20px_rgba(20,10,70,0.3)] transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:rotate-0 group-focus-within:translate-y-0 group-focus-within:rotate-0 motion-reduce:transition-none"
    />
  );
}

/* ---------- Card ---------- */
function BatchCard({ batch }) {
  return (
    <motion.article
      variants={fadeUp}
      data-card
      className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-48px)/3)]"
    >
      {/* inner div: hover lift yahan hai, taaki framer-motion ke transform se clash na ho */}
      <div className="group flex h-full flex-col border border-black/10 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#43358F] hover:shadow-[0_18px_40px_rgba(67,53,143,0.18)] focus-within:border-[#43358F]">
        <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#7B57E0] to-[#43358F]">
          {batch.latest && (
            <span className="absolute left-4 top-4 z-10 bg-brand-orange px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              Latest
            </span>
          )}
          <DocPreview />
        </div>

        <div className="flex flex-1 flex-col p-5 lg:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-orange lg:text-xs">
            Placement Record
          </p>
          <h3 className="mt-2 text-xl font-semibold text-[#141414] lg:text-2xl">{batch.title}</h3>
          <p className="mt-2 text-xs text-black/60 lg:text-sm">
            {batch.records ? `${batch.records} student records  •  PDF` : 'PDF'}
          </p>

          <hr className="my-4 border-black/10 lg:my-5" />

          <div className="mt-auto flex flex-wrap gap-2">
            <a
              href={batch.pdf}
              download
              aria-label={`Download PDF, ${batch.title}`}
              className="flex min-w-[150px] flex-1 items-center justify-center gap-2 border border-brand-orange bg-brand-orange px-3 py-3 text-sm font-medium text-white transition-colors duration-300 group-hover:border-[#43358F] group-hover:bg-[#43358F] group-focus-within:border-[#43358F] group-focus-within:bg-[#43358F]"
            >
              <Icon d={ICONS.download} />
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ---------- Section ---------- */
export default function PlacementRecords() {
  const trackRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: true });
  const canScroll = !(edge.start && edge.end);

  const updateEdge = () => {
    const el = trackRef.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  };

  useEffect(() => {
    updateEdge();
    window.addEventListener('resize', updateEdge);
    return () => window.removeEventListener('resize', updateEdge);
  }, []);

  const slide = (dir) => {
    const el = trackRef.current;
    const card = el?.querySelector('[data-card]');
    if (card) el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: 'smooth' });
  };

  const arrowCls =
    'grid size-10 place-items-center border border-brand-orange transition-colors duration-300 disabled:cursor-default lg:size-11';

  return (
    <motion.section
      variants={sectionStagger}
      initial="hidden"
      animate="visible"
      className="relative overflow-hidden bg-white bg-[url('/images/home/gird-bg-img.webp')] bg-contain bg-center py-12 lg:pb-[95px] lg:pt-[80px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[50px] w-[55px] bg-[url('/images/home/red-shap-bg.svg')] bg-contain bg-right-top bg-no-repeat md:h-[65px] md:w-[72px] lg:h-[82px] lg:w-[90px]"
      />
      <BottomLeftSquare color="bg-[#F5C400]" />

      <span aria-hidden="true" className="absolute left-[6.4%] top-[16.5%] hidden size-[30px] bg-[#F8EFA6] 2xl:block" />
      <span aria-hidden="true" className="absolute left-[12.8%] top-[80%] hidden size-[30px] bg-[#CFC8F2] 2xl:block" />
      <span aria-hidden="true" className="absolute left-[92.2%] top-[70%] hidden size-[30px] bg-[#BFE6F8] 2xl:block" />
      <span aria-hidden="true" className="absolute left-[88%] top-[18%] hidden size-[30px] bg-[#FBD9E6] 2xl:block" />

      <div className="custom-container relative">
        <motion.div variants={fadeUp} className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-[48px] lg:leading-tight">
              <span className="font-light">Placement </span>
              <span className="font-semibold italic">Records</span>
            </h2>
            <p className="mt-3 max-w-[640px] text-sm text-black/70 lg:text-[16px]">
              Students placed with leading recruiters across Marketing, Finance, HR and SCM. Download the complete
              placement record for each batch as a PDF.
            </p>
          </div>

          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Previous batches"
              onClick={() => slide(-1)}
              disabled={edge.start}
              className={`${arrowCls} bg-[#FFF6EE] text-black enabled:hover:bg-brand-orange enabled:hover:text-white`}
            >
              <Icon d={ICONS.left} />
            </button>
            <button
              type="button"
              aria-label="Next batches"
              onClick={() => slide(1)}
              disabled={edge.end}
              className={`${arrowCls} bg-brand-orange text-white enabled:hover:bg-[#43358F]`}
            >
              <Icon d={ICONS.right} />
            </button>
          </div>
        </motion.div>

        <motion.div
          ref={trackRef}
          onScroll={updateEdge}
          variants={cardsStagger}
          className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 pt-2 [scrollbar-width:none] lg:mt-9 lg:gap-8 [&::-webkit-scrollbar]:hidden"
        >
          {BATCHES.map((b) => (
            <BatchCard key={b.id} batch={b} />
          ))}
        </motion.div>
        <motion.p variants={fadeUp} className="mt-2 flex items-start gap-3 text-sm text-black/60 lg:mt-4 lg:text-base">
          <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 bg-brand-orange lg:mt-2" />
          Each PDF lists the student’s name, specialization and recruiting company.
        </motion.p>
      </div>
    </motion.section>
  );
}