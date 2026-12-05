import Image from 'next/image';
import Link from 'next/link';
import { Bookmark } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeLeft, fadeRight, fadeUp, stagger, viewport } from '@/_lib/motion';

/* ---------- JSON data: first = big card, next two = side cards ---------- */
const POSTS = [
  {
    slug: '5-tips-to-create-a-successful-marketing-strategy-for-you-startup',
    category: 'Community Building',
    title: '5 Tips to Create a Successful Marketing Strategy for you Startup',
    excerpt: 'A breakdown of the five tips that can help you build a successful startup marketing strategy',
    date: 'November 17, 2026',
    iso: '2026-11-17',
    author: 'Team AIMS IBS',
    img: 'images/blogs/recent-blog-img-1.webp',
  },
  {
    slug: 'gap-year-before-college-pros-cons-and-better-alternatives',
    category: 'Community Building',
    title: 'Gap Year Before College: Pros, Cons and Better Alternatives',
    excerpt: 'An analysis of the benefits and trade-offs of a gap year program, along with ways to plan a',
    date: 'October 27, 2026',
    iso: '2026-10-27',
    author: 'Team AIMS IBS',
    img: 'images/blogs/recent-blog-img-2.webp',
  },
  {
    slug: 'is-entrepreneurship-right-for-you-advantages-and-challenges',
    category: 'Community Building',
    title: 'Is Entrepreneurship Right for You? Advantages and Challenges',
    excerpt: 'Understand the benefits, risks and skills involved before deciding whether',
    date: 'October 27, 2026',
    iso: '2026-10-27',
    author: 'Team AIMS IBS',
    img: 'images/blogs/recent-blog-img-3.webp',
  },
];
const [featured, ...side] = POSTS;

/* ---------- Animations ---------- */
const ease = 'easeOut';
const sectionStagger = stagger(0.15);
const sideStagger = stagger(0.2);

const squareVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: 'backOut', delay: 0.3 },
  },
};
const squarePop = {
  hidden: { opacity: 0, scale: 0 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease, delay: 0.4 } },
};

/* ---------- Small pieces ---------- */
function Pill({ children }) {
  return (
    <span className="inline-block bg-[#9B8AF0] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-white transition-colors duration-300 group-hover:bg-brand-orange">
      {children}
    </span>
  );
}

function Meta({ post }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <span className="relative size-7 shrink-0 overflow-hidden rounded-full p-1 bg-white lg:size-8">
          <Image
            src={process.env.IMG_PATH + 'images/logo.svg'}
            alt=""
            aria-hidden="true"
            fill
            sizes="30px"
            quality={100}
            unoptimized
            className="object-contain"
          />
        </span>
        <span className="text-xs text-white lg:text-[13px]">{post.author}</span>
      </div>
      <time dateTime={post.iso} className="text-[10px] uppercase tracking-wide text-white/70 lg:text-xs">
        {post.date}
      </time>
    </div>
  );
}

export default function RecentBlogs() {
  return (
    <motion.section
      variants={sectionStagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="relative overflow-hidden bg-[#43358F] bg-[url('/images/about-us/recent-blog-img.svg')] bg-cover bg-center py-14 lg:pb-[88px] lg:pt-[100px]"
    >
      {/* Top-right shape image (add recent-blogs-shap.webp) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-8 w-16 lg:h-[50px] lg:w-[100px]"
      >
        <motion.span variants={squareVariants} className="block h-full w-full origin-top-right bg-[#9080EE]" />
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-16 w-8 lg:h-[100px] lg:w-[50px]"
      >
        <motion.span variants={squareVariants} className="block h-full w-full origin-top-right bg-[#9080EE]" />
      </motion.div>

      {/* Bottom-left yellow square */}
      <motion.span
        aria-hidden="true"
        variants={squarePop}
        className="absolute bottom-0 left-0 size-7 origin-bottom-left bg-[#F5C400] lg:size-[34px]"
      />

      <div className="custom-container">
        <motion.h2 variants={fadeUp} className="text-3xl text-white sm:text-4xl lg:text-5xl lg:leading-tight">
          <span className="font-light">AIMS IBS </span>
          <span className="font-semibold italic">Look Through</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mt-4 max-w-[720px] text-sm leading-relaxed text-white/80 lg:mt-5 lg:text-[17px] lg:leading-[1.7]"
        >
          Explore valuable business insights, proven strategies, and inspiring success stories to enhance your
          entrepreneurial journey and emerge as a global leader.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-6 lg:mt-[44px]">
          <Link
            href="#all-blogs"
            className="group/link inline-flex items-center gap-2.5 text-sm text-white underline underline-offset-4 transition-colors hover:text-brand-orange lg:text-base"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <g clipPath="url(#clip0_2857_54333)">
                <path
                  d="M0.210938 15.791H7.96778V7.75684H16.001V6.90205e-07L0.210938 0L0.210938 15.791Z"
                  fill="#E34A21"
                />
              </g>
              <defs>
                <clipPath id="clip0_2857_54333">
                  <rect width="16" height="16" fill="white" />
                </clipPath>
              </defs>
            </svg>{' '}
            Recent Blog posts
          </Link>
        </motion.div>

        <div className="mt-5 grid gap-10 lg:mt-[22px] lg:grid-cols-[654fr_550fr] lg:items-start lg:gap-[56px]">
          {/* Big card */}
          <motion.article variants={fadeLeft} className="group relative">
            <div className="relative aspect-[654/370] overflow-hidden">
              <Image
                src={process.env.IMG_PATH + featured.img}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 654px, 100vw"
                quality={100}
                unoptimized
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>

            <div className="mt-5 lg:mt-2">
              <Pill>{featured.category}</Pill>
            </div>

            <h3 className="mt-3 text-xl font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#C9BEFA] lg:mt-4 lg:text-[26px]">
              <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0">
                {featured.title}
              </Link>
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-white/80 lg:text-[15px]">{featured.excerpt}</p>
            <span className="mt-4 block h-px origin-left bg-brand-orange transition-transform duration-500 group-hover:scale-x-100 lg:mt-5" />
            <div className="mt-4 lg:mt-5">
              <Meta post={featured} />
            </div>
          </motion.article>

          {/* Two side cards */}
          <motion.div variants={sideStagger} className="flex flex-col gap-8 lg:gap-[38px]">
            {side.map((post) => (
              <motion.article
                key={post.slug}
                variants={fadeRight}
                className="group relative flex flex-col gap-4 sm:flex-row sm:gap-6 lg:gap-[20px]"
              >
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-[224/264] sm:w-[41%]">
                  <Image
                    src={process.env.IMG_PATH + post.img}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1024px) 224px, (min-width: 640px) 40vw, 100vw"
                    quality={100}
                    unoptimized
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div>
                    <Pill>{post.category}</Pill>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#C9BEFA] lg:text-[24px]">
                    <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-white/80 lg:text-[14px]">{post.excerpt}</p>

                  <div className="mt-auto pt-4">
                    <span className="block h-px bg-brand-orange" />
                    <div className="mt-4">
                      <Meta post={post} />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
