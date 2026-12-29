'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';
import DragMarquee from '../Common/DragMarquee';

const BG = '#43358F'; // colour of the section background, used by the edge gradients

/* ---------- Animations ---------- */
const ease = 'easeOut';
const headStagger = stagger(0.12);

export default function LivePresentations({ data }) {
  if (!data) return null;

  const rowOne = data.rowOne || [];
  const rowTwo = data.rowTwo || [];
  const ROWS = [rowOne, rowTwo].filter((row) => row.length > 0);

  if (ROWS?.length === 0) return null;

  return (
    <section
      style={{ backgroundColor: BG }}
      className="relative bg-[url('/images/student-life/live-bg.webp')] bg-cover bg-center py-12 lg:pb-[98px] lg:pt-[100px]"
    >
      {/* Top-right cyan square */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease }}
        className="absolute right-0 top-0 z-10 size-8 origin-top-right bg-[#0EA5E9] lg:size-[47px]"
      />

      <div className="custom-container">
        <motion.div
          variants={headStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl text-white sm:text-4xl lg:text-[44px] lg:leading-tight"
            dangerouslySetInnerHTML={{
              __html: data.heading || 'Live Project <span class="font-semibold italic">Presentations</span>',
            }}
          />
          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-[790px] text-sm leading-relaxed text-white/80 lg:mt-5 lg:text-[16px] lg:leading-[1.75]"
            dangerouslySetInnerHTML={{
              __html:
                data.description ||
                'Students explore actual business challenges, undertake research, analyze available information and develop <span class="font-medium text-white">actionable recommendations.</span>',
            }}
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease }}
        className="mt-8 space-y-[10px] lg:mt-[59px] lg:space-y-[15px]"
      >
        {ROWS?.map((row, r) => (
          <DragMarquee key={r} direction={r === 0 ? 'right' : 'left'} speed={50} gap={15} pauseOnHover fade={BG}>
            {row.map((p, i) => (
              <div
                key={p.url || p.publicId || i}
                className="group relative aspect-[181/194] w-[170px] overflow-hidden sm:w-[220px] lg:w-[281px]"
              >
                <Image
                  src={p.url || process.env.IMG_PATH + p.src}
                  alt={p.alt || `Live project presentation photo ${r * 12 + i + 1}`}
                  fill
                  sizes="(min-width: 1024px) 281px, 220px"
                  quality={100}
                  unoptimized
                  draggable={false}
                  className="select-none object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
            ))}
          </DragMarquee>
        ))}
      </motion.div>
    </section>
  );
}
