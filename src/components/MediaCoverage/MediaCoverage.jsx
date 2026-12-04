'use client';

import { useCallback, useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeLeft, fadeUp } from '@/_lib/motion';
import VideoModal, { getYouTubeId } from '../Modals/VideoModal';

/* ---------- JSON data ---------- */
// youtube: any YouTube link. thumb is optional (if empty, the YouTube thumbnail is used).
const VIDEOS = [
  {
    title: 'Celebrates Gandhi Jayanti by',
    highlight: 'Planting Trees',
    desc: 'Dr. Venkatesh A. Arakeri, Principal of AIMS IBS College, said that the principles and ideals of Gandhiji should serve as a model for today’s generation, and in this regard, we are working to instill his values among students.',
    youtube: 'https://youtube.com/shorts/hodQTSnjwhw', // replace with your link
    thumb: '', // e.g. 'images/media/video-1.webp'
  },
  {
    title: 'Management',
    highlight: 'Fest 2025',
    desc: 'AIMS IBS has been featured in Suryodaya 24 TV for successfully organizing the prestigious National Inter-College Management Event – LAKSHYA 2025.',
    youtube: 'https://youtu.be/j3go9VtffJE', // replace with your link
    thumb: '', // e.g. 'images/media/video-2.webp'
  },
];

const ITEMS = VIDEOS.map((v) => {
  const id = getYouTubeId(v.youtube);
  const thumbSrc = v.thumb
    ? process.env.IMG_PATH + v.thumb
    : id
      ? `https://img.youtube.com/vi/${id}/hqdefault.jpg`
      : '';
  return { ...v, id, thumbSrc };
});

/* ---------- Animations ---------- */
const ease = 'easeOut';
const cardViewport = { once: true, amount: 0.25 };

// Card rises in, then its parts follow one after another
const cardIn = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease, when: 'beforeChildren', staggerChildren: 0.12 },
  },
};
const playPop = {
  hidden: { opacity: 0, scale: 0 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 18 } },
};
const lineDraw = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.6, ease: 'easeInOut' } },
};

export default function MediaCoverage() {
  // The video that is open in the popup (null = closed)
  const [active, setActive] = useState(null);
  const closeModal = useCallback(() => setActive(null), []);

  return (
    <section className="relative overflow-hidden bg-white py-12 lg:py-[100px]">
      {/* Top-right lilac shape (made with CSS, no image needed) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease }}
        className="pointer-events-none absolute right-0 top-0 size-[50px] bg-[#9B8AF0] [clip-path:polygon(0_0,100%_0,100%_100%,50%_100%,50%_50%,0_50%)] md:size-[70px] lg:size-[99px]"
      />

      {/* Bottom-left pink square */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease }}
        className="absolute bottom-0 left-0 size-8 origin-bottom-left bg-[#F0668F] lg:size-[49px]"
      />

      <div className="custom-container">
        <ul>
          {ITEMS.map((v) => (
            <li
              key={v.title}
              className="border-b border-black/10 py-8 first:pt-0 last:border-0 last:pb-0 lg:py-[57px] lg:first:pt-0 lg:last:pb-0"
            >
              <motion.article
                variants={cardIn}
                initial="hidden"
                whileInView="visible"
                viewport={cardViewport}
                className="group flex flex-col border border-[#43358F] bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(67,53,143,0.2)] lg:min-h-[404px] lg:flex-row"
              >
                {/* Image box: purple bg image + video thumbnail with the play button */}
                <motion.div
                  variants={fadeLeft}
                  className="grid shrink-0 place-items-center bg-[#2E2070] bg-[url('/images/about-us/coverage-card-bg.webp')] bg-cover bg-center px-[4%] py-8 lg:w-[48.2%] lg:py-[51px]"
                >
                  <button
                    type="button"
                    onClick={() => v.id && setActive(v)}
                    aria-label={`Play video: ${v.title} ${v.highlight}`}
                    className="group/play relative block aspect-[324/196] w-full overflow-hidden bg-black/40 outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                  >
                    {v.thumbSrc && (
                      <Image
                        src={v.thumbSrc}
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes="(min-width: 1024px) 500px, 90vw"
                        quality={80}
                        className="object-cover transition-transform duration-700 ease-out group-hover/play:scale-110"
                      />
                    )}

                    {/* Darken a little on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover/play:bg-black/20"
                    />

                    {/* Orange play button */}
                    <span className="absolute inset-0 grid place-items-center">
                      <motion.span
                        variants={playPop}
                        className="relative grid size-12 place-items-center rounded-full bg-[#FF7A00] text-white transition-transform duration-300 group-hover/play:scale-110 lg:size-[55px]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-[#FF7A00]/60 opacity-0 group-hover/play:animate-ping group-hover/play:opacity-100"
                        />
                        <Play className="relative size-5 fill-white lg:size-6" />
                      </motion.span>
                    </span>
                  </button>
                </motion.div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-center px-5 py-7 sm:px-8 lg:pl-[79px] lg:pr-[112px]">
                  <motion.h3
                    variants={fadeUp}
                    className="text-2xl italic leading-[1.2] text-[#212121] transition-colors duration-300 group-hover:text-[#43358F] sm:text-3xl lg:text-[36px]"
                  >
                    <span className="font-light">{v.title} </span>
                    <span className="font-semibold">{v.highlight}</span>
                  </motion.h3>

                  <motion.span
                    variants={lineDraw}
                    className="my-4 block h-px origin-left bg-[#00000047] lg:my-[26px]"
                  />

                  <motion.p variants={fadeUp} className="text-sm leading-[1.75] text-[#212121] lg:text-[18px]">
                    {v.desc}
                  </motion.p>
                </div>
              </motion.article>
            </li>
          ))}
        </ul>
      </div>

      {/* The popup lives in its own component; this section only says which video to open */}
      <VideoModal
        youtube={active?.youtube ?? null}
        title={active ? `${active.title} ${active.highlight}` : 'Video'}
        onClose={closeModal}
      />
    </section>
  );
}
