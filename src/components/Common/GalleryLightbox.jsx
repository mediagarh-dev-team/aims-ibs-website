import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const SWIPE_DISTANCE = 60;
const SWIPE_SPEED = 500;

const slide = {
  enter: (dir) => ({ x: dir > 0 ? 90 : -90, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -90 : 90, opacity: 0 }),
};

const stop = (e) => e.stopPropagation();

/** Resolve a gallery src: Cloudinary URLs pass through, static paths get IMG_PATH */
function resolveSrc(src) {
  if (!src) return '';
  return src.startsWith('http') ? src : process.env.IMG_PATH + src;
}

/**
 * Props
 * images        : [{ src, alt }]  all images of the category (src is relative to process.env.IMG_PATH)
 * index         : number to open that image, null to close
 * title         : shown at the top (e.g. the category name)
 * onIndexChange : (i) => void  called on arrows, swipe, thumbnails and keyboard
 * onClose       : () => void   (keep it stable, e.g. useCallback)
 */
export default function GalleryLightbox({ images = [], index = null, title = '', onIndexChange, onClose }) {
  const n = images.length;
  const open = index !== null && n > 0;

  const [mounted, setMounted] = useState(false);
  const [direction, setDirection] = useState(1);
  const [last, setLast] = useState(0); // keeps the last image on screen while the popup fades out

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (index !== null) setLast(index);
  }, [index]);

  const i = index ?? last;

  const go = useCallback(
    (j, dir) => {
      setDirection(dir);
      onIndexChange(((j % n) + n) % n);
    },
    [n, onIndexChange],
  );
  const next = useCallback(() => go(i + 1, 1), [go, i]);
  const prev = useCallback(() => go(i - 1, -1), [go, i]);

  // Lock page scroll, and return focus to the thumbnail that opened the popup
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      opener?.focus?.();
    };
  }, [open]);

  // Keyboard: Esc, left and right arrows
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, next, prev, onClose]);

  // Preload the neighbouring images so next/previous feels instant
  useEffect(() => {
    if (!open) return;
    [i - 1, i + 1].forEach((j) => {
      const img = new window.Image();
      img.src = resolveSrc(images[((j % n) + n) % n].src);
    });
  }, [open, i, n, images]);

  // Keep the active thumbnail in view
  useEffect(() => {
    if (!open) return;
    document
      .getElementById(`gl-thumb-${i}`)
      ?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }, [open, i]);

  if (!mounted) return null;

  const current = images[i];

  return createPortal(
    <AnimatePresence>
      {open && current && (
        <motion.div
          key="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-sm"
        >
          {/* Top bar */}
          <div
            onClick={stop}
            className="flex shrink-0 items-center justify-between gap-4 px-4 py-3 text-white lg:px-8 lg:py-5"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium lg:text-base">{title}</p>
              <p className="mt-0.5 text-xs tabular-nums text-white/60">
                {i + 1} / {n}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              autoFocus
              className="grid size-10 shrink-0 place-items-center text-white transition-all duration-300 hover:rotate-90 hover:text-brand-orange"
            >
              <X className="size-6" />
            </button>
          </div>

          {/* Stage: click the dark area to close, swipe to change image */}
          <div onClick={onClose} className="relative min-h-0 flex-1">
            <div onClick={stop} className="absolute inset-x-2 inset-y-1 sm:inset-x-16 lg:inset-x-[110px] lg:inset-y-3">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={i}
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ x: { type: 'spring', stiffness: 300, damping: 32 }, opacity: { duration: 0.2 } }}
                  drag={n > 1 ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.4}
                  onDragEnd={(_, { offset, velocity }) => {
                    if (offset.x < -SWIPE_DISTANCE || velocity.x < -SWIPE_SPEED) next();
                    else if (offset.x > SWIPE_DISTANCE || velocity.x > SWIPE_SPEED) prev();
                  }}
                  className="absolute inset-0 cursor-grab active:cursor-grabbing"
                >
                  <Image
                    src={resolveSrc(current.src)}
                    alt={current.alt || `${title} photo ${i + 1}`}
                    fill
                    sizes="100vw"
                    quality={100}
                    unoptimized
                    draggable={false}
                    className="select-none object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {n > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    stop(e);
                    prev();
                  }}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center bg-black/50 text-white transition-all duration-300 hover:bg-brand-orange sm:left-4 lg:left-8 lg:size-12"
                >
                  <ChevronLeft className="size-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    stop(e);
                    next();
                  }}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center bg-black/50 text-white transition-all duration-300 hover:bg-brand-orange sm:right-4 lg:right-8 lg:size-12"
                >
                  <ChevronRight className="size-6" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {n > 1 && (
            <div onClick={stop} className="shrink-0 px-2 pb-3 pt-3 lg:px-8 lg:pb-5">
              <div className="mx-auto flex max-w-full gap-2 overflow-x-auto py-1 [scrollbar-width:none] lg:max-w-[1100px] lg:justify-start">
                {images.map((im, j) => (
                  <button
                    key={im.src}
                    id={`gl-thumb-${j}`}
                    type="button"
                    onClick={() => go(j, j > i ? 1 : -1)}
                    aria-label={`Show image ${j + 1}`}
                    aria-current={j === i}
                    className={`relative h-12 w-[68px] shrink-0 overflow-hidden outline-none transition-all duration-300 lg:h-14 lg:w-[80px] ${
                      j === i
                        ? 'opacity-100 ring-2 ring-brand-orange'
                        : 'opacity-50 hover:opacity-100 focus-visible:opacity-100'
                    }`}
                  >
                    <Image
                      src={resolveSrc(im.src)}
                      alt=""
                      aria-hidden="true"
                      fill
                      sizes="80px"
                      quality={60}
                      unoptimized
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

