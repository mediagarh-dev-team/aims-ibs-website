'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { motion } from 'framer-motion';
import { fadeRight, fadeUp, stagger } from '@/_lib/motion';
import 'swiper/css';
import TopRightShape from '../Common/TopRightShape';

/* ---------- Animations ---------- */
const ease = 'easeOut';
const sectionStagger = stagger(0.12);

export default function IndustrialVisits({ data }) {
  if (!data || !data.tabs || data.tabs.length === 0) return null;

  const TABS = data.tabs;
  const swiperRef = useRef(null);
  const [active, setActive] = useState(TABS[0].id);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const tab = TABS.find((t) => t.id === active);

  const sync = (s) => {
    setAtStart(s.isBeginning);
    setAtEnd(s.isEnd);
  };

  return (
    <motion.section
      variants={sectionStagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="relative overflow-hidden bg-[#43358F] bg-[url('/images/student-life/visits-bg.webp')] bg-cover bg-center py-14 [--edge:max(2rem,calc((100vw_-_1344px)/2_+_2rem))] lg:pb-[100px] lg:pt-[105px]"
    >
      {/* Top-right cube shape (add visits-shap.webp) */}
      <TopRightShape color="bg-[#9686F0]" />

      {/* Heading + text, arrows on the right */}
      <div className="px-[var(--edge)]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <motion.div variants={fadeUp}>
            <h2
              className="text-3xl text-white sm:text-4xl lg:text-[44px] lg:leading-tight"
              dangerouslySetInnerHTML={{
                __html: data.heading || 'Industrial <span class="font-semibold italic">Visits</span>',
              }}
            />
            <p
              className="mt-4 max-w-[790px] text-sm leading-relaxed text-white/85 lg:mt-6 lg:text-[17px] lg:leading-[1.7]"
              dangerouslySetInnerHTML={{
                __html:
                  data.description ||
                  'Students visit the top companies, providing first-hand exposure to real-world business operations, industry practices, organisational structures and workplace environments.',
              }}
            />
          </motion.div>

          <motion.div variants={fadeUp} className="flex shrink-0 gap-0.5">
            <button
              type="button"
              aria-label="Previous"
              disabled={atStart}
              onClick={() => swiperRef.current?.slidePrev()}
              className="grid size-10 place-items-center border-2 border-brand-orange bg-[#FFF1EC] text-black transition-colors hover:bg-brand-orange hover:text-white disabled:pointer-events-none disabled:opacity-50 lg:size-12"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next"
              disabled={atEnd}
              onClick={() => swiperRef.current?.slideNext()}
              className="grid size-10 place-items-center border-2 border-brand-orange bg-brand-orange text-white transition-colors hover:border-[#d63f14] hover:bg-[#d63f14] disabled:pointer-events-none disabled:opacity-50 lg:size-12"
            >
              <ChevronRight className="size-5" />
            </button>
          </motion.div>
        </div>

        {/* Tabs */}
        <motion.div
          variants={fadeUp}
          role="tablist"
          aria-label="Industrial visits"
          className="mt-6 flex flex-wrap gap-2 lg:mt-[39px] lg:gap-[9px]"
        >
          {TABS.map((t) => {
            const on = t.id === active;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(t.id)}
                className={`relative h-10 border px-4 text-xs font-semibold transition-colors duration-300 lg:h-[51px] lg:px-[19px] lg:text-[15px] ${
                  on
                    ? 'border-white text-[#43358F]'
                    : 'border-white/30 bg-white/5 text-white hover:border-white hover:bg-white/15'
                }`}
              >
                {/* White background slides to the selected tab */}
                {on && (
                  <motion.span
                    layoutId="visit-tab-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                    className="absolute inset-0 bg-white"
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Slider: starts at the container's left edge and runs out to the right edge of the screen */}
      <motion.div variants={fadeRight} className="mt-6 pl-[var(--edge)] lg:mt-[33px]">
        {/* key = tab: every tab opens its own slider from the first photo */}
        <motion.div
          key={active}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <Swiper
            slidesPerView="auto"
            spaceBetween={0}
            speed={600}
            grabCursor
            onSwiper={(s) => {
              swiperRef.current = s;
              sync(s);
            }}
            onSlideChange={sync}
            onResize={sync}
            onUpdate={sync}
          >
            {tab.images.map((im, i) => (
              <SwiperSlide
                key={im.src || im.url}
                style={{ width: 'clamp(220px, 19.8vw, 380px)' }}
                className="mr-4 last:mr-0 lg:mr-6"
              >
                <div className="group relative aspect-[252/305] w-full overflow-hidden bg-black/20">
                  <Image
                    src={im.url || process.env.IMG_PATH + im.src}
                    alt={im.alt || `${tab.label} industrial visit, photo ${i + 1}`}
                    fill
                    sizes="(min-width: 1024px) 380px, 70vw"
                    quality={100}
                    unoptimized
                    draggable={false}
                    className="select-none object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#43358F]/0 transition-colors duration-300 group-hover:bg-[#43358F]/20"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
