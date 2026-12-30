import Image from 'next/image';
import { Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';

/* ---------- Animations ---------- */
const ease = 'easeOut';
const headStagger = stagger(0.12);
const cardViewport = { once: true, amount: 0.2 };

const cardIn = {
  hidden: { opacity: 0, y: 50 },
  visible: (col) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease, delay: col * 0.12 },
  }),
};

export default function MentoringSessions({ data }) {
  if (!data || !data.sessions || data.sessions.length === 0) return null;

  const { headingLight = 'Industry Mentoring', headingBold = 'Sessions', sessionLabel = '', sessions } = data;

  return (
    <section className="relative overflow-hidden bg-white py-12 lg:pb-[100px] lg:pt-[105px]">
      {/* Bottom-right square */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease }}
        className="absolute bottom-0 right-0 size-8 origin-bottom-right bg-[#0EA5E9] lg:size-[46px]"
      />

      <div className="custom-container">
        <motion.div
          variants={headStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-[46px] lg:leading-tight">
            <span className="font-light">{headingLight} </span>
            <span className="font-semibold italic">{headingBold}</span>
          </motion.h2>
          {sessionLabel && (
            <motion.p variants={fadeUp} className="mt-3 text-lg text-brand-orange lg:mt-4 lg:text-[22px]">
              {sessionLabel}
            </motion.p>
          )}
        </motion.div>

        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-[57px] lg:gap-x-6 lg:gap-y-6">
          {sessions.map((s, i) => (
            <motion.li
              key={s.title + i}
              custom={i % 2}
              variants={cardIn}
              initial="hidden"
              whileInView="visible"
              viewport={cardViewport}
            >
              <article className="group flex h-full flex-col border border-[#E4E6F0] bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(67,53,143,0.15)]">
                {/* Session image */}
                <div className="relative aspect-[409/157] w-full overflow-hidden bg-[#F5F3FF]">
                  {s.image?.url ? (
                    <Image
                      src={s.image.url}
                      alt={s.image.alt || s.title}
                      fill
                      sizes="(min-width: 1024px) 629px, (min-width: 768px) 50vw, 100vw"
                      quality={100}
                      unoptimized
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center text-5xl text-[#43358F]/20">🎓</div>
                  )}
                </div>

                <div className="flex flex-1 flex-col px-5 pb-6 pt-5 lg:px-8 lg:pb-8 lg:pt-[37px]">
                  <h3 className="text-lg font-semibold leading-snug text-black transition-colors duration-300 group-hover:text-[#43358F] lg:text-[21px]">
                    {s.title}
                  </h3>

                  {/* Tag + Download */}
                  <div className="mt-auto pt-6 lg:pt-[35px]">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4 lg:pt-[13px]">
                      {s.tag && (
                        <span className="bg-[#F0EDFB] px-2 py-1 text-xs font-medium text-[#43358F] lg:text-[15px]">
                          {s.tag}
                        </span>
                      )}

                      {s.report && (
                        <a
                          href={s.report}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn inline-flex items-center gap-2 bg-brand-orange px-4 py-2.5 text-xs font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d63f14] hover:shadow-[0_10px_20px_rgba(240,75,29,0.35)] lg:px-[18px] lg:py-[11px] lg:text-[15px]"
                        >
                          Download report
                          <Download className="size-3.5 transition-transform duration-300 group-hover/btn:translate-y-0.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
