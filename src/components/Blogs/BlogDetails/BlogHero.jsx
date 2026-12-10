import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeRight, fadeUp, stagger } from '@/_lib/motion';

/* ---------- Image resolver ---------- */
function resolveImg(url) {
  if (!url) return null;
  if (url.startsWith('http')) return url;
  return `/${url.replace(/^\//, '')}`;
}

const ease = 'easeOut';
const heroStagger = stagger(0.12);

const bgZoom = {
  hidden: { scale: 1.1 },
  visible: { scale: 1, transition: { duration: 1.6, ease } },
};
const stairIn = {
  hidden: { opacity: 0, x: 60, y: 60 },
  visible: { opacity: 1, x: 0, y: 0, transition: { duration: 1, ease, delay: 0.4 } },
};

export default function BlogHero({ post }) {
  if (!post) return null;

  const coverImg = resolveImg(post.coverImage?.url);
  const category = post.categories?.[0]?.name || 'General';
  const dateStr = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    : '';

  return (
    <motion.section
      variants={heroStagger}
      initial="hidden"
      animate="visible"
      className="relative overflow-hidden bg-[#BDB0F2]"
    >
      {/* Background image */}
      <motion.div
        aria-hidden="true"
        variants={bgZoom}
        className="absolute inset-0 bg-[url('/images/blogs/blog-detail-bg-hero.svg')] bg-cover bg-center"
      />

      {/* Bottom-right red shape */}
      <motion.div
        aria-hidden="true"
        variants={stairIn}
        className="pointer-events-none absolute bottom-0 right-0 z-10 aspect-[59/62] w-12 bg-[url('/images/blogs/blog-hero-bg-shap.svg')] bg-contain bg-right-bottom bg-no-repeat md:w-[70px] lg:w-[96px]"
      />

      <div className="custom-container relative flex flex-col lg:min-h-[783px]">
        <motion.div variants={fadeUp}>
          <Link
            href="/blog"
            className="group mt-6 inline-flex w-fit items-center gap-1.5 text-sm text-black transition-colors hover:text-[#43358F] lg:mt-[54px]"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Go Back
          </Link>
        </motion.div>

        <div className="grid flex-1 items-center gap-8 pb-12 pt-6 lg:grid-cols-[1fr_593px] lg:gap-[60px] lg:pb-[55px] lg:pt-[30px]">
          {/* Left: meta + title */}
          <div>
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="bg-[#43358F] px-3 py-1.5 text-[10px] font-medium uppercase tracking-wide text-white lg:text-[11px]">
                {category}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-black/80 lg:text-[13px]">
                <span className="size-1.5 bg-[#43358F]" />
                <time dateTime={post.publishedAt}>{dateStr}</time>
              </span>
              {post.readTime && (
                <span className="flex items-center gap-1.5 text-xs text-black/80 lg:text-[13px]">
                  <span className="size-1.5 bg-[#43358F]" />
                  {post.readTime}
                </span>
              )}
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-5 max-w-[560px] text-3xl font-semibold leading-[1.2] text-black sm:text-4xl lg:mt-[30px] lg:text-[42px]"
            >
              {post.title}
            </motion.h1>
          </div>

          {/* Right: cover image */}
          <motion.div
            variants={fadeRight}
            className="group relative mx-auto aspect-[366/396] w-full max-w-[593px] overflow-hidden lg:mx-0"
          >
            {coverImg ? (
              <Image
                src={coverImg}
                alt={post.title}
                fill
                priority
                sizes="(min-width: 1024px) 593px, 100vw"
                quality={100}
                unoptimized
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            ) : (
              <div className="h-full w-full bg-[#BDB0F2]" />
            )}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
