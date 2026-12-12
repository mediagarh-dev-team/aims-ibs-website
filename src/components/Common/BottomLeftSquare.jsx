'use client';

/**
 * BottomLeftSquare
 *
 * The single animated square that sits in the bottom-left corner of a section.
 *
 * Props:
 *   color  — Tailwind bg class  e.g. 'bg-[#F5C400]'  (required)
 *   size   — Tailwind size classes for mobile + lg  (default: 'size-8 lg:size-[45px]')
 *   zIndex — extra z class if needed               (default: '')
 */

import { motion } from 'framer-motion';

export default function BottomLeftSquare({
  color,
  size  = 'size-8 lg:size-[45px]',
  zIndex = '',
}) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`absolute bottom-0 left-0 origin-bottom-left ${color} ${size} ${zIndex}`.trim()}
    />
  );
}
