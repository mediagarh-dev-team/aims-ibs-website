'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';
import DragMarquee from '../Common/DragMarquee';

/* ---------- Animations ---------- */
const ease = 'easeOut';
const headStagger = stagger(0.12);

export default function CaseOMania({ data }) {
  if (!data || !data.images || data.images.length === 0) return null;

  const PHOTOS = data.images;

  return (
    <section className="relative bg-white py-12 lg:pb-[100px] lg:pt-[100px]">
      {/* Top-left pink square */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease }}
        className="absolute left-0 top-0 z-10 size-8 origin-top-left bg-[#F0668F] lg:size-[47px]"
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
            className="text-3xl sm:text-4xl lg:text-[44px] lg:leading-tight"
            dangerouslySetInnerHTML={{
              __html: data.heading || 'Case-o-<span class="font-semibold italic">Mania</span>',
            }}
          />
          <motion.p variants={fadeUp} className="mt-3 text-lg text-brand-orange lg:mt-4 lg:text-[21px]">
            {data.subheading || 'AIMS IBS Modern Turnaround to Case Studies'}
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-[790px] text-sm leading-relaxed text-black/80 lg:mt-5 lg:text-[16px] lg:leading-[1.75]"
          >
            {data.description ||
              'An engaging case study competition that encourages students to think critically, analyse business situations and develop strategic solutions to real-world managerial challenges'}
          </motion.p>
        </motion.div>
      </div>

      {/* Marquee strip (full width, gradient background) */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease }}
        className="mt-8 lg:mt-[62px]"
      >
        <DragMarquee
          direction="left"
          speed={60}
          gap={15}
          pauseOnHover
          className="bg-[linear-gradient(90deg,#D7CCF5_0%,#F3EEFC_50%,#D7CCF5_100%)] py-4 lg:py-6"
        >
          {PHOTOS.map((p, i) => (
            <div
              key={p.url || p.publicId || i}
              style={{ aspectRatio: p.ratio || 0.92 }}
              className="group relative h-[240px] overflow-hidden sm:h-[320px] lg:h-[448px]"
            >
              <Image
                src={p.url || process.env.IMG_PATH + p.src}
                alt={p.alt || `Case-o-Mania photo ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 410px, 260px"
                quality={100}
                unoptimized
                draggable={false}
                className="select-none object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          ))}
        </DragMarquee>
      </motion.div>
    </section>
  );
}
