import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';

/* No static fallback — association cards come only from the DB.
   Cards without a name are dropped; the section hides itself when
   nothing managed remains. */

// Height-stable layout: every card reserves the same vertical space
// (tag row + image at the ACTIVE aspect + fixed-height details area), so
// swiping never grows or shrinks the section. Inactive cards simply fade
// their tag/details out and are scaled down by SIDE_SCALE.
const INITIAL_SLIDE = 1;

// Neighbour cards are shown at this size compared to the active card (278 / 372 of the design)
const SIDE_SCALE = 0.747;

/* ---------- Animations ---------- */
const sectionStagger = stagger(0.15);

/** Map DB items to render shape, dropping unusable ones */
function buildItems(data) {
  return (data?.items || [])
    .map((a) => ({
      country: a.country || '',
      name: a.name || '',
      desc: a.desc || '',
      href: a.href || '/international-associations',
      img: a.image?.url || '',
    }))
    .filter((a) => a.name);
}

export default function GlobalAssociations({ data = null }) {
  const headingLight = data?.headingLight || '';
  const headingBold = data?.headingBold || '';

  const ASSOCIATIONS = buildItems(data);

  // Nothing managed — the whole section stays hidden
  if (!ASSOCIATIONS.length) return null;

  // The slider stays hidden until Swiper has positioned the starting card (no jump on load)
  const [ready, setReady] = useState(false);

  return (
    <motion.section
      variants={sectionStagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="overflow-hidden bg-[#43358F] py-14 lg:pb-[113px] lg:pt-[83px]"
    >
      <div className="custom-container">
        {(headingLight || headingBold) && (
          <motion.h2
            variants={fadeUp}
            className="text-balance text-center text-3xl text-white sm:text-4xl lg:text-[46px] lg:leading-tight"
          >
            <span className="font-light">{headingLight} </span>
            <span className="font-semibold italic">{headingBold}</span>
          </motion.h2>
        )}
      </div>

      <motion.div variants={fadeUp} className="mt-10 lg:mt-[76px]">
        <Swiper
          modules={[Keyboard]}
          keyboard={{ enabled: true, onlyInViewport: true }}
          centeredSlides
          slidesPerView="auto"
          spaceBetween={0}
          initialSlide={INITIAL_SLIDE}
          slideToClickedSlide
          grabCursor
          speed={700}
          onSwiper={() => setReady(true)}
          className={`transition-opacity duration-500 [&_.swiper-wrapper]:items-center ${
            ready ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {ASSOCIATIONS.map((a) => (
            <SwiperSlide key={a.name} style={{ width: 'clamp(280px, 34vw, 656px)' }}>
              {({ isActive }) => (
                <div className="@container">
                  {/* Non-active cards are shown smaller; the active card shows its full details */}
                  <div
                    style={{ scale: isActive ? 1 : SIDE_SCALE }}
                    className={`origin-center transition-[scale,opacity] duration-700 ease-out ${
                      isActive ? 'opacity-100' : 'cursor-pointer opacity-80 hover:opacity-100'
                    }`}
                  >
                    {/* Country tag — space always reserved; fades in/out on the active card */}
                    <p
                      aria-hidden={!isActive}
                      className={`flex items-center gap-2 pb-3 font-mono text-[10px] uppercase tracking-wider text-white transition-opacity duration-500 lg:text-[11px] ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <span className="size-2 shrink-0 rounded-full bg-brand-orange" />
                      {a.country}
                    </p>

                    {/* Image — same aspect for every card so the box height never changes */}
                    <div style={{ aspectRatio: '372 / 215' }} className="group relative w-full overflow-hidden">
                      {a.img ? (
                        <Image
                          src={a.img.startsWith('http') ? a.img : process.env.IMG_PATH + a.img}
                          alt={a.name}
                          fill
                          sizes="(min-width: 1024px) 656px, 80vw"
                          quality={100}
                          unoptimized
                          draggable={false}
                          className="select-none object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <span aria-hidden="true" className="absolute inset-0 bg-[#8D78F0]/60" />
                      )}

                      <div className="absolute left-[6.7%] top-1/2 max-w-[80%] -translate-y-1/2 bg-white px-[2%] py-[0.8%]">
                        <span className="block text-[clamp(13px,4.9cqw,32px)] leading-[1.15] text-black">{a.name}</span>
                      </div>
                    </div>

                    {/* Details — fixed-height area on every card; content fades with the active card.
                        min-height covers the 4-line description plus the "Know more" link, so the
                        section height stays constant while swiping. */}
                    <div className="min-h-[150px] pt-1.5" aria-hidden={!isActive}>
                      <div
                        className={`border-l-2 border-[#8D78F0]/70 pl-5 pb-1 transition-opacity duration-500 lg:pl-[25px] ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <p className="line-clamp-4 text-[clamp(12px,2.3cqw,16px)] leading-[1.75] text-white/90">
                          {a.desc}
                        </p>
                        <Link
                          href={a.href}
                          tabIndex={isActive ? 0 : -1}
                          className="group/more mt-3 inline-flex items-center gap-2 text-sm text-white underline underline-offset-4 transition-colors hover:text-brand-orange"
                        >
                          Know more
                          <ArrowRight className="size-3.5 text-brand-orange transition-transform duration-300 group-hover/more:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </motion.section>
  );
}
