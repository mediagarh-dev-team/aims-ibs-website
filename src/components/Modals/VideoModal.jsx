'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const ease = [0.25, 0.1, 0.25, 1];

// Works with watch, youtu.be, embed, shorts and live links
export function getYouTubeId(url = '') {
  const m = url?.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
}

export default function VideoModal({ youtube, title = 'Video', onClose }) {
  const id = getYouTubeId(youtube);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!id) return;
    const opener = document.activeElement;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      opener?.focus?.();
    };
  }, [id, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {id && (
        /* ── Backdrop ── */
        <motion.div
          key="overlay"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
        >
          {/* ── Card ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.32, ease }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[900px] rounded-2xl overflow-hidden bg-[#0f0f0f] shadow-[0_32px_80px_rgba(0,0,0,0.7)] ring-1 ring-white/10"
          >
            {/* ── Close button (inside card, top-right) ── */}
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Close video"
              className="absolute top-3 right-3 z-10 flex items-center justify-center size-8 rounded-full bg-black/50 text-white/70 backdrop-blur-sm transition-all duration-200 hover:bg-[#FF7A00] hover:text-white hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]"
            >
              <X className="size-4" />
            </button>

            {/* ── Video ── */}
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
                title={title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="h-full w-full"
              />
            </div>

            {/* ── Title bar ── */}
            <div className="flex items-center gap-3 px-5 py-3.5 bg-[#0f0f0f]">
              <span className="size-2 shrink-0 rounded-full bg-[#FF7A00]" />
              <p className="truncate text-sm font-medium text-white/80">{title}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
