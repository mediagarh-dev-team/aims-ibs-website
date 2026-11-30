import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeUp } from '@/_lib/motion';

const DEFAULTS = {
  headingLight: 'The Visionaries Behind',
  headingBold: 'AIMS IBS',
  items: [
    {
      name: 'Dr. Venkatesh Arakeri',
      role: 'Director, Principal',
      image: { url: 'images/about-us/visionaries-img-5.webp', alt: 'Dr. Venkatesh Arakeri' },
    },
    {
      name: 'Ambika Venkatesh Arakeri',
      role: 'Executive Director',
      image: { url: 'images/about-us/visionaries-img-6.webp', alt: 'Ambika Venkatesh Arakeri' },
    },
    {
      name: 'Dr. Chandra Sekhar Korapala',
      role: 'Trustee',
      image: { url: 'images/about-us/visionaries-img-3.webp', alt: 'Dr. Chandra Sekhar Korapala' },
    },
    {
      name: 'Rekha Aswathanarayana',
      role: 'Director- Admissions',
      image: { url: 'images/about-us/visionaries-img-9.webp', alt: 'Rekha Aswathanarayana' },
    },
    {
      name: 'Satish Narayanaswamy',
      role: 'Trustee',
      image: { url: 'images/about-us/visionaries-img-1.webp', alt: 'Satish Narayanaswamy' },
    },
    {
      name: 'Soumya Krishnamurthy',
      role: 'Director- Training & Placements',
      image: { url: 'images/about-us/visionaries-img-2.webp', alt: 'Soumya Krishnamurthy' },
    },
    {
      name: 'K J Hemanth Kumar',
      role: 'Trustee',
      image: { url: 'images/about-us/visionaries-img-4.webp', alt: 'K J Hemanth Kumar' },
    },
    { name: 'Ramya J', role: 'Director', image: { url: 'images/about-us/visionaries-img-7.webp', alt: 'Ramya J' } },
    {
      name: 'Dr. Vinaychandra Mahendrakar',
      role: 'Trustee',
      image: { url: 'images/about-us/visionaries-img-8.webp', alt: 'Dr. Vinaychandra Mahendrakar' },
    },
    { name: 'Suma D B', role: 'Director', image: { url: 'images/about-us/visionaries-img-10.webp', alt: 'Suma D B' } },
  ],
};

const ease = 'easeOut';

const inView = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, amount: 0.3 },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (col) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease, delay: col * 0.12 },
  }),
};

const squareVariant = {
  hidden: { opacity: 0, x: -40, y: 40 },
  visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.2, ease } },
};

function getImgSrc(image) {
  if (!image?.url) return '';
  return image.url.startsWith('http') ? image.url : process.env.IMG_PATH + image.url;
}

export default function Visionaries({ data }) {
  const d = {
    headingLight: data?.headingLight || DEFAULTS.headingLight,
    headingBold: data?.headingBold || DEFAULTS.headingBold,
    items: data?.items?.length ? data.items : DEFAULTS.items,
  };

  return (
    <section className="relative overflow-hidden bg-white py-12 lg:py-[90px]">
      {/* Yellow square, bottom-left */}
      <motion.span
        aria-hidden="true"
        variants={squareVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0 }}
        className="absolute bottom-0 left-0 size-8 bg-[#F5C400] lg:size-10"
      />

      <div className="custom-container relative">
        <motion.h2
          variants={fadeUp}
          {...inView}
          className="text-center text-[28px] leading-9 sm:text-[32px] lg:text-[48px] lg:leading-13"
        >
          <span className="font-light">{d.headingLight} </span>
          <span className="font-semibold italic">{d.headingBold}</span>
        </motion.h2>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-10 lg:grid-cols-3 lg:gap-5">
          {d.items.map((v, i) => (
            <motion.li key={v.name + i} variants={cardVariant} custom={i % 3} {...inView}>
              <article className="group relative h-43 bg-[url('/images/about-us/image-bg.webp')] bg-cover bg-center p-2.5 transition-all duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(75,58,158,0.35)] sm:h-[190px] lg:h-[219px]">
                <div className="relative flex h-full items-center overflow-hidden bg-white">
                  {/* Name + designation */}
                  <div className="relative z-10 w-[56%] pl-4 pr-1 lg:pl-6 xl:pl-9">
                    <h3 className="text-base font-semibold leading-tight text-black transition-colors duration-300 group-hover:text-[#5B3FD1] lg:text-[15px] xl:text-lg 2xl:text-[24px]">
                      {v.name}
                    </h3>
                    <p className="mt-2 text-xs text-black/70 lg:text-[11px] xl:text-[14px]">{v.role}</p>
                  </div>

                  {/* Background shape + photo */}
                  <div className="absolute inset-y-0 right-0 w-[52%]">
                    <div className="absolute inset-0 bg-[url('/images/about-us/visionaries-bg-img.webp')] bg-contain bg-right bg-no-repeat transition-transform duration-500 ease-out group-hover:scale-110" />
                    {getImgSrc(v.image) && (
                      <Image
                        src={getImgSrc(v.image)}
                        alt={v.image?.alt || v.name}
                        fill
                        sizes="(min-width: 1280px) 196px, 160px"
                        quality={100}
                        unoptimized
                        className="origin-bottom object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    )}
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
