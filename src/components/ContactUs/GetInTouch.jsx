import { ArrowUpRight, Mail, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';
import TopRightShape from '@/components/Common/TopRightShape';
import { fadeLeft, fadeRight, fadeUp, stagger } from '@/_lib/motion';

/* ---------- Add your links here ---------- */
const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.421440675554!2d77.69432809999999!3d12.816020999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae6c4a312594b7%3A0xa70f49468a9ed125!2sAIMS%20IBS%20Business%20School%20%7C%20Best%20MBA%20college%20in%20Bangalore!5e0!3m2!1sen!2sin!4v1797055255830!5m2!1sen!2sin';
const DIRECTIONS_URL = 'https://maps.app.goo.gl/UJQ5a2VhBwnSEAWu6';

/* ---------- JSON data ---------- */
const PLACE = {
  name: 'AIMS IBS Business School',
  address:
    '#235, Bommasandra Industrial Area, 3rd Phase KIADB, Near Electronics City, Hosur Main Road, Bangalore â€“ 560 099, Karnataka, India.',
};

const CONTACTS = [
  { label: 'Phone', value: '+91-77958-52804', href: 'tel:+917795852804', icon: Smartphone },
  { label: 'Alternate Phone', value: '+91-98455-26633', href: 'tel:+919845526633', icon: Smartphone },
  { label: 'E-mail', value: 'info@aimsibs.com', href: 'mailto:info@aimsibs.com', icon: Mail },
];

const OFFICE_HOURS = [
  'Monday â€“ Friday: 9:30 AM to 5:30 PM',
  'Saturday: 10:00 AM to 2:00 PM',
  'Sundays & Public Holidays â€“ Closed',
];

/* ---------- Animations ---------- */
const ease = 'easeOut';
const sectionStagger = stagger(0.12);
const infoStagger = stagger(0.1);

const boxesIn = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease } },
};
const squarePop = {
  hidden: { opacity: 0, scale: 0 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease, delay: 0.4 } },
};
// Blue bar grows down along the map
const barDraw = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.9, ease: 'easeInOut', delay: 0.3 } },
};
const cardSlide = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease, delay: 0.5 } },
};
const buttonRise = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease, delay: 0.7 } },
};

/* ---------- Shown until you add the Marito form ---------- */
function FormPlaceholder() {
  return (
    <div className="grid min-h-[300px] place-items-center border border-dashed border-[#9B8AF0]/60 p-6 text-center text-sm text-black/50 lg:min-h-[424px]">
      The Marito form goes here
    </div>
  );
}

/**
 * Props
 * form : your Marito form (component, iframe, or a div that the Marito script fills).
 *        If it is not passed, a dashed placeholder is shown in the same space.
 */
export default function GetInTouch({ form = null }) {
  return (
    <motion.section
      variants={sectionStagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="relative overflow-hidden bg-white py-12 lg:pb-[97px] lg:pt-[95px]"
    >
      {/* Top-right L-shape */}
      <TopRightShape color="bg-[#9080EE]" />
      <motion.span
        aria-hidden="true"
        variants={squarePop}
        className="absolute bottom-0 left-0 size-8 origin-bottom-left bg-[#F5C400] lg:size-[50px]"
      />

      <div className="custom-container">
        {/* Heading + 3x3 boxes image */}
        <div className="flex items-start justify-between gap-6">
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-[48px] lg:leading-tight">
            <span className="font-light">Get in Touch with </span>
            <span className="font-semibold italic">AIMS IBS</span>
          </motion.h2>

          <motion.div
            aria-hidden="true"
            variants={boxesIn}
            className="mr-6 mt-3 hidden h-[35px] w-[59px] shrink-0 bg-[url('/images/contact/contact-boxes.webp')] bg-contain bg-right bg-no-repeat sm:block"
          />
        </div>

        <motion.p
          variants={fadeUp}
          className="mt-4 max-w-[1240px] text-sm leading-relaxed text-black/70 lg:mt-5 lg:text-[17px] lg:leading-[1.7]"
        >
          Whether youâ€™re seeking admission guidance, program details, or general supportâ€”our team is here to assist you
          every step of the way. Reach out to us using the details below, or drop your query through our contact form.
        </motion.p>

        <div className="mt-10 grid gap-10 lg:mt-[105px] lg:grid-cols-[547fr_560fr] lg:gap-[clamp(40px,6vw,120px)]">
          {/* Left: form slot + contact info + office hours */}
          <div>
            <motion.h2 variants={fadeLeft} className="text-3xl sm:text-4xl lg:text-[44px] lg:leading-tight">
              <span className="font-light">Reach </span>
              <span className="font-semibold italic">Us Quickly</span>
            </motion.h2>

            <motion.p variants={fadeUp} className="mt-3 text-sm text-black/70 lg:mt-4 lg:text-[16px]">
              Fill out the form below, and weâ€™ll get back to you within 24 hours.
            </motion.p>

            {/* The Marito form is placed here */}
            <motion.div variants={fadeUp} id="contact-form" className="mt-6 lg:mt-8">
              {form ?? <FormPlaceholder />}
            </motion.div>

            {/* Phone, alternate phone, e-mail */}
            <motion.ul variants={infoStagger} className="mt-6 flex flex-wrap gap-x-6 gap-y-5 lg:mt-8">
              {CONTACTS.map(({ label, value, href, icon: Icon }) => (
                <motion.li key={label} variants={fadeUp}>
                  <a href={href} className="group flex items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center bg-[#FDECE6] text-brand-orange transition-colors duration-300 group-hover:bg-brand-orange group-hover:text-white lg:size-[39px]">
                      <Icon className="size-4 lg:size-[18px]" strokeWidth={1.75} />
                    </span>
                    <span>
                      <span className="block text-xs font-bold text-black lg:text-sm">{label}</span>
                      <span className="block text-xs font-medium text-[#43358F] transition-colors duration-300 group-hover:text-brand-orange lg:text-sm">
                        {value}
                      </span>
                    </span>
                  </a>
                </motion.li>
              ))}
            </motion.ul>

            {/* Office hours */}
            <motion.div variants={fadeUp} className="mt-8 lg:mt-10">
              <p className="text-sm font-bold text-black lg:text-base">Office Hours:</p>
              <ul className="mt-3 space-y-3.5 lg:mt-4">
                {OFFICE_HOURS.map((t) => (
                  <li key={t} className="flex items-center gap-3 text-xs text-black/80 lg:text-sm">
                    <span className="size-1.5 shrink-0 bg-brand-orange" />
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right: map + blue vertical bar (as tall as the left column) */}
          <motion.div variants={fadeRight} className="flex min-h-[360px] lg:min-h-[500px]">
            <div className="relative flex-1 overflow-hidden bg-[#E5E3DF]">
              {MAP_EMBED_URL ? (
                <iframe
                  src={MAP_EMBED_URL}
                  title="AIMS IBS Business School location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-black/50">
                  Add your Google Maps embed URL in MAP_EMBED_URL
                </div>
              )}

              {/* Place card, top-left */}
              <motion.div
                variants={cardSlide}
                className="absolute left-3 top-3 z-10 w-[calc(100%-24px)] max-w-[448px] border border-[#9B8AF0] bg-white p-3 shadow-sm lg:left-[22px] lg:top-[22px] lg:w-[79%] lg:p-[15px]"
              >
                <p className="flex items-center gap-2 text-sm font-bold text-[#43358F] lg:text-[15px]">
                  <span className="size-2 shrink-0 rounded-full bg-red-500" />
                  {PLACE.name}
                </p>
                <p className="mt-2 text-xs leading-snug text-black/70 lg:text-[13px]">{PLACE.address}</p>
              </motion.div>

              {/* Get Directions, bottom-left */}
              <motion.div
                variants={buttonRise}
                className="absolute bottom-3 left-3 z-10 lg:bottom-[22px] lg:left-[22px]"
              >
                <a
                  href={DIRECTIONS_URL || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 bg-brand-orange px-4 py-2.5 text-xs font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d63f14] hover:shadow-[0_10px_20px_rgba(240,75,29,0.4)] lg:px-5 lg:py-3"
                >
                  Get Directions
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </motion.div>
            </div>

            {/* Blue vertical bar on the right of the map */}
            <motion.div variants={barDraw} className="w-3 shrink-0 origin-top bg-[#43358F] sm:w-5 lg:w-[42px]" />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

