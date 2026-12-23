import { motion } from 'framer-motion';
import { fadeUp, stagger } from '@/_lib/motion';
import ScheduleCard from './ScheduleCard';
import BottomLeftSquare from '../Common/BottomLeftSquare';

const GROUPS = [
  {
    id: 'week-1',
    label: 'Week 1',
    meta: 'Days 1 – 6',
    items: [
      {
        tag: 'Day 1',
        title: 'Ice Break Session',
        sub: 'Yogi Anish · 10 AM – 4 PM',
        img: 'images/programs/parakh-img-day-1.webp',
      },
      {
        tag: 'Day 2',
        title: 'Jaadu Ki Chaadi',
        sub: 'Jaysimha · 10 AM – 4 PM',
        img: 'images/programs/parakh-img-day-2.webp',
      },
      {
        tag: 'Day 3',
        title: 'Ek Minute Ka Thadka',
        sub: 'Prof. Rekha Aswathnarayana · 10 AM – 4 PM',
        img: 'images/programs/parakh-img-day-3.webp',
      },
      {
        tag: 'Day 4',
        title: 'Miracle 100',
        sub: 'UG Dept · 10 AM – 4 PM',
        img: 'images/programs/parakh-img-day-4.webp',
      },
      {
        tag: 'Day 5',
        title: 'Lakshya',
        sub: 'Dr. Ambika Venkatesh Arakeri · 10 AM – 4 PM',
        img: 'images/programs/parakh-img-day-5.webp',
      },
      {
        tag: 'Day 6',
        title: 'Yoga Day & Health Mania',
        sub: '10 AM – 4 PM',
        img: 'images/programs/parakh-img-day-6.webp',
      },
    ],
  },
  {
    id: 'week-2',
    label: 'Week 2',
    meta: 'Days 7 – 12',
    items: [
      {
        tag: 'Day 7',
        title: 'Wow Day',
        sub: 'Prof. Smitha Kollur · 10 AM – 4 PM',
        img: 'images/programs/parakh-img-day-7.webp',
      },
      { tag: 'Day 8', title: 'Chakde', sub: '8th day of PARAKH', img: 'images/programs/parakh-img-day-8.webp' },
      {
        tag: 'Day 9',
        title: 'Day With Director',
        sub: '9th day of PARAKH',
        img: 'images/programs/parakh-img-day-9.webp',
      },
      { tag: 'Day 10', title: 'Udaan', sub: '10th day of PARAKH', img: 'images/programs/parakh-img-day-10.webp' },
      {
        tag: 'Day 11',
        title: 'Art of Living',
        sub: '11th day of PARAKH',
        img: 'images/programs/parakh-img-day-11.webp',
      },
      {
        tag: 'Day 12',
        title: 'Stress Mania',
        sub: '12th day of PARAKH',
        img: 'images/programs/parakh-img-day-12.webp',
      },
    ],
  },
  {
    id: 'week-3',
    label: 'Week 3',
    meta: 'Days 13 – 16',
    items: [
      {
        tag: 'Day 13',
        title: 'Treasure Hunt',
        sub: '13th day of PARAKH',
        img: 'images/programs/parakh-img-day-13.webp',
      },
      { tag: 'Day 14', title: 'Talents Day', sub: '14th day of PARAKH', img: 'images/programs/parakh-img-day-14.webp' }, // the design says "13th"; check if it should be 14th
      {
        tag: 'Day 15',
        title: 'Outbound Time',
        sub: '14th & 15th day of PARAKH',
        img: 'images/programs/parakh-img-day-15.webp',
      },
      {
        tag: 'Day 16',
        title: 'Fresher’s Day',
        sub: '16th day of PARAKH',
        img: 'images/programs/parakh-img-day-16.webp',
      },
    ],
  },
  {
    id: 'certificate',
    label: 'Certificate Courses',
    meta: 'Luminaries',
    items: [
      {
        tag: 'B.Com · BBA',
        title: 'Stock Market & Investment',
        sub: 'Luminaries · 17th, 18th & 22nd',
        img: 'images/programs/stock-parakh-img.webp',
      },
      {
        tag: 'BCA',
        title: 'Python Essentials',
        sub: 'Luminaries · 18th, 19th, 20th, 22nd, 24th & 25th',
        img: 'images/programs/python-parakh-img.webp',
      },
    ],
  },
];

/* ---------- Animations ---------- */
const ease = 'easeOut';
const headStagger = stagger(0.12);
const groupHeadStagger = stagger(0.1);

const labelIn = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
};
const lineDraw = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.8, ease: 'easeInOut' } },
};

export default function ParakhSchedule() {
  return (
    <section className="relative overflow-hidden bg-[#F6F4FD] py-12 lg:pb-[110px] lg:pt-[70px]">
      <BottomLeftSquare color="bg-[#F5C400]" />

      <div className="custom-container relative">
        {/* Heading */}
        <motion.div
          variants={headStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-[10px] font-medium uppercase tracking-[0.2em] text-brand-orange lg:text-xs"
          >
            Week-wise Schedule
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-3 text-3xl sm:text-4xl lg:mt-4 lg:text-5xl lg:leading-tight">
            <span className="font-light">Parakh, </span>
            <span className="font-semibold italic">Week by Week</span>
          </motion.h2>
        </motion.div>

        {/* Week groups */}
        <div className="mt-10 space-y-12 lg:mt-[75px] lg:space-y-[80px]">
          {GROUPS.map((g) => (
            <div key={g.id}>
              {/* Group header: purple label, meta text and a thin line that draws */}
              <motion.div
                variants={groupHeadStagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.6 }}
                className="flex items-center gap-3 lg:gap-[13px]"
              >
                <motion.span
                  variants={labelIn}
                  className="shrink-0 bg-[#43358F] px-3.5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-white lg:px-[19px] lg:py-[11px] lg:text-[15px]"
                >
                  {g.label}
                </motion.span>
                <motion.span variants={fadeUp} className="shrink-0 text-sm text-black lg:text-base">
                  {g.meta}
                </motion.span>
                <motion.span variants={lineDraw} className="h-px flex-1 origin-left bg-black/10" />
              </motion.div>

              {/* Cards */}
              <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:mt-[35px] lg:grid-cols-3 lg:gap-8">
                {g.items.map((c, i) => (
                  <ScheduleCard key={c.title} {...c} col={i % 3} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
