import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeUp, stagger, viewport } from '@/_lib/motion';

/* ---------- JSON data ---------- */
const FAQS = [
  {
    q: 'What are the five key elements of a successful startup marketing strategy?',
    a: 'A startup marketing strategy needs a defined customer, a clear offer, measurable goals and budget, suitable channels, and a process for reviewing results.',
  },
  {
    q: 'What is the difference between a marketing strategy and a marketing plan for a startup?',
    a: 'Add your answer here.',
  },
];

/* ---------- Animations ---------- */
const ease = 'easeOut';
const sectionStagger = stagger(0.12);
const listStagger = stagger(0.1);

const boxesIn = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};

export default function BlogFaqs() {
  const [open, setOpen] = useState(0);

  return (
    <motion.section
      variants={sectionStagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="bg-white py-12 lg:py-[72px]"
    >
      <div className="custom-container relative">
        {/* Top-right 3x3 boxes (add faq-boxes.webp) */}
        <motion.div
          aria-hidden="true"
          variants={boxesIn}
          className="pointer-events-none absolute right-8 top-0 h-5 w-11 bg-[url('/images/blogs/faq-boxes.webp')] bg-contain bg-right bg-no-repeat md:h-7 md:w-16 lg:h-[34px] lg:w-[82px]"
        />

        <motion.h2 variants={fadeUp} className="text-3xl font-semibold italic sm:text-4xl lg:text-5xl">
          FAQs
        </motion.h2>

        <motion.ul variants={listStagger} className="mt-6 lg:mt-[38px]">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.li key={f.q} variants={fadeUp}>
                <div
                  className={`transition-colors duration-300 ${
                    isOpen ? '' : 'border-b border-[#9ED8BE] bg-[#F3FCF7] hover:bg-[#E3F7EC]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`blog-faq-${i}`}
                    className={`flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors duration-300 lg:px-5 lg:py-[19px] ${
                      isOpen ? 'bg-[#EDEBFA]' : ''
                    }`}
                  >
                    <span
                      className={`text-sm font-medium transition-colors duration-300 lg:text-base ${
                        isOpen ? 'text-[#43358F]' : 'text-black'
                      }`}
                    >
                      {f.q}
                    </span>
                    {isOpen ? <Minus className="size-4 shrink-0" /> : <Plus className="size-4 shrink-0" />}
                  </button>

                  <div
                    id={`blog-faq-${i}`}
                    role="region"
                    className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border border-[#9B8AF0] bg-white px-4 py-4 text-sm leading-relaxed text-black lg:px-5 lg:py-[19px] lg:text-[15px]">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </motion.section>
  );
}
