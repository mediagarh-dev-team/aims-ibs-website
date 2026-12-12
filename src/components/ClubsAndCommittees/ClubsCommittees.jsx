'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';
import TopRightShape from '../Common/TopRightShape';

/* ---------- JSON data ---------- */
const INTRO =
  'Our clubs and committees create vibrant platforms for innovation, leadership, cultural expression, and professional growth. From entrepreneurship and career advancement to sports, sustainability, and thought leadership, these initiatives help students explore their passions, sharpen skills, and build lasting networks that prepare them for success in every sphere of life.';

const CLUBS = [
  {
    lead: 'IIC \u2013 The ',
    bold: 'Entrepreneurship Club',
    desc: 'The Institution\u2019s Innovation Council (IIC) serves as a premier platform nurturing entrepreneurial talent and innovation. It curates high-impact programs including ideation labs, investor connect sessions, and startup showcases to inspire the next generation of changemakers.',
    img: 'images/vission-mission/leadership-img-1.webp',
  },
  {
    lead: 'Social Media and ',
    bold: 'Public Relations Club',
    desc: 'This club is the voice of the institution, curating a compelling digital narrative and managing strategic communications. It amplifies the institute\u2019s presence across media platforms through engaging content, creative storytelling, and brand stewardship.',
    img: 'images/vission-mission/leadership-img-2.webp',
  },
  {
    lead: 'Environment, Sustainability, Cultural and ',
    bold: 'Sports Club',
    desc: 'A confluence of green initiatives, cultural expression, and athletic excellence, this club champions sustainability, inclusivity, and holistic well-being. It orchestrates vibrant campus life through eco-campaigns, cultural festivals, and sporting events.',
    img: 'images/vission-mission/leadership-img-3.webp',
  },
  {
    lead: 'Career Advancement Committee (UG) and ',
    bold: 'Alumni Networking Committee',
    desc: 'This committee plays a pivotal role in shaping students\u2019 professional trajectories. It delivers career guidance, industry alignment, and placement readiness while cultivating enduring relationships with a distinguished alumni network.',
    img: 'images/vission-mission/leadership-img-4.webp',
  },
  {
    lead: 'Specialization ',
    bold: 'Clubs',
    desc: 'Discipline-specific hubs that promote thought leadership and experiential learning within key business domains:',
    img: 'images/vission-mission/leadership-img-5.webp',
  },
  {
    lead: 'Leadership, Industry Talks, and ',
    bold: 'Kaizen Club',
    desc: 'This elite forum nurtures leadership excellence and a mindset of continuous improvement. It hosts CXO dialogues, thought leadership series, and transformational learning events that bridge academia and industry.',
    img: 'images/vission-mission/leadership-img-6.webp',
  },
  {
    lead: 'The Certification, Skill Development, and ',
    bold: 'Library Committee',
    desc: 'Committed to academic distinction and lifelong learning, this committee curates globally-relevant certifications, advanced skill-building modules, and robust library resources to empower scholarly and professional excellence.',
    img: 'images/vission-mission/leadership-img-7.webp',
  },
];

/* ---------- Animations ---------- */
const ease = 'easeOut';
const headStagger = stagger(0.12);
const itemStagger = stagger(0.12);
const headViewport = { once: true, amount: 0.4 };
const itemViewport = { once: true, amount: 0.25 };

const imageReveal = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 1, ease: 'easeInOut' } },
};
const imageSettle = {
  hidden: { scale: 1.15 },
  visible: { scale: 1, transition: { duration: 1.2, ease } },
};

export default function ClubsCommittees() {
  return (
    <section className="relative overflow-hidden bg-white bg-[url('/images/about-us/clubs-section-bg.svg')] bg-cover bg-top bg-no-repeat py-14 lg:pb-[100px] lg:pt-[90px]">
      <TopRightShape color="bg-[#F04B1D]" />

      {/* Bottom-left square */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease }}
        className="absolute bottom-0 left-0 size-8 origin-bottom-left bg-[#2EC4F3] lg:size-[49px]"
      />

      <div className="custom-container">
        {/* Heading + intro */}
        <motion.div
          variants={headStagger}
          initial="hidden"
          whileInView="visible"
          viewport={headViewport}
          className="mx-auto max-w-[1112px] text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="text-balance text-3xl leading-tight sm:text-4xl lg:text-[44px] lg:leading-[1.2]"
          >
            <span className="font-light">Clubs Leadership, Creativity, </span>
            <span className="font-semibold italic">and Lifelong Connections</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-sm leading-relaxed text-black/70 lg:mt-6 lg:text-base lg:leading-[1.75]"
          >
            {INTRO}
          </motion.p>
        </motion.div>

        {/* Clubs */}
        <ul className="mt-10 flex flex-col gap-12 lg:mt-[60px] lg:gap-[56px]">
          {CLUBS.map((c) => (
            <motion.li
              key={c.bold}
              variants={itemStagger}
              initial="hidden"
              whileInView="visible"
              viewport={itemViewport}
              className="group"
            >
              <motion.h3
                variants={fadeUp}
                className="max-w-[850px] text-2xl leading-[1.2] text-black sm:text-3xl lg:text-[48px]"
              >
                <span className="font-light">{c.lead}</span>
                <span className="font-semibold italic transition-colors duration-300 group-hover:text-[#43358F]">
                  {c.bold}
                </span>
              </motion.h3>

              <motion.p
                variants={fadeUp}
                className="mt-3 text-sm leading-relaxed text-black/70 lg:mt-[18px] lg:text-[15px] lg:leading-[1.75]"
              >
                {c.desc}
              </motion.p>

              {/* Image frame */}
              <div className="relative mt-5 aspect-[16/10] overflow-hidden ring-[3px] ring-transparent transition-shadow duration-300 group-hover:ring-[#2FB36D] sm:aspect-[16/7] lg:mt-[25px] lg:aspect-auto lg:h-[280px]">
                <motion.div variants={imageReveal} className="absolute inset-0">
                  <motion.div variants={imageSettle} className="relative h-full w-full">
                    <Image
                      src={process.env.IMG_PATH + c.img}
                      alt={`${c.lead}${c.bold}`}
                      fill
                      sizes="(min-width: 1024px) 1280px, 100vw"
                      quality={100}
                      unoptimized
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </motion.div>
                </motion.div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
