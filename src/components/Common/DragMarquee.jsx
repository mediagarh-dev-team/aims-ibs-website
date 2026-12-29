import { Children, useEffect, useRef, useState } from 'react';
import { animate, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from 'framer-motion';

// Keeps v inside [min, max): this is what makes the loop seamless
const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/**
 * Props
 * direction    : 'left' (items move left) | 'right' (items move right)
 * speed        : px per second
 * gap          : px between items (a number, not a Tailwind class)
 * pauseOnHover : pause while the mouse is over it (touch screens are not affected)
 * draggable    : drag with mouse or swipe on touch; it keeps looping after you let go
 * fade         : colour for the left and right gradient layers (e.g. '#43358F'). Leave empty for none.
 * fadeWidth    : width of those gradient layers
 * className    : classes for the outer wrapper (background, padding...)
 *
 * Give every child a fixed size (width and height, or height + aspect-ratio),
 * so the loop length is known before the images load.
 */
export default function DragMarquee({
  children,
  direction = 'left',
  speed = 60,
  gap = 16,
  pauseOnHover = true,
  draggable = true,
  fade,
  fadeWidth = 'clamp(40px, 9%, 170px)',
  className = '',
}) {
  const containerRef = useRef(null);
  const groupRef = useRef(null);
  const hovering = useRef(false);
  const dragging = useRef(false);
  const glide = useRef(null);

  const [groupW, setGroupW] = useState(0);
  const [copies, setCopies] = useState(2);

  const reduceMotion = useReducedMotion();
  const inView = useInView(containerRef, { margin: '200px' });

  const x = useMotionValue(0); // free position (can grow without limit)
  const tx = useMotionValue(0); // the wrapped position that is drawn

  // Measure one group of items, and how many copies are needed to fill the screen
  useEffect(() => {
    const measure = () => {
      const g = groupRef.current?.offsetWidth ?? 0;
      const c = containerRef.current?.offsetWidth ?? 0;
      setGroupW(g);
      setCopies(g ? Math.max(2, Math.ceil(c / g) + 1) : 2);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (groupRef.current) ro.observe(groupRef.current);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [children]);

  // Whenever x changes, draw the wrapped position
  useEffect(() => {
    const apply = () => tx.set(groupW ? wrap(-groupW, 0, x.get()) : 0);
    apply();
    return x.on('change', apply);
  }, [groupW, x, tx]);

  // Auto movement
  useAnimationFrame((_, delta) => {
    if (!groupW || reduceMotion || !inView || dragging.current || glide.current) return;
    if (pauseOnHover && hovering.current) return;
    const step = (speed * Math.min(delta, 64)) / 1000;
    x.set(x.get() + (direction === 'left' ? -step : step));
  });

  // Drag: move with the finger or mouse, then glide a little and carry on
  const onPanStart = () => {
    glide.current?.stop();
    glide.current = null;
    dragging.current = true;
  };
  const onPan = (_, info) => x.set(x.get() + info.delta.x);
  const onPanEnd = (_, info) => {
    dragging.current = false;
    glide.current = animate(x, x.get() + info.velocity.x * 0.3, {
      duration: 0.8,
      ease: 'easeOut',
      onComplete: () => {
        glide.current = null;
      },
    });
  };

  const items = Children.toArray(children);

  return (
    <div
      ref={containerRef}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') hovering.current = true;
      }}
      onPointerLeave={() => {
        hovering.current = false;
      }}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        {...(draggable ? { onPanStart, onPan, onPanEnd } : {})}
        style={{ x: tx, touchAction: 'pan-y' }}
        className={`flex w-max select-none ${draggable ? 'cursor-grab active:cursor-grabbing' : ''}`}
      >
        {Array.from({ length: copies }, (_, c) => (
          <div
            key={c}
            ref={c === 0 ? groupRef : undefined}
            aria-hidden={c > 0 ? true : undefined}
            className="flex shrink-0"
          >
            {items.map((child, i) => (
              <div key={`${c}-${i}`} className="shrink-0" style={{ marginRight: gap }}>
                {child}
              </div>
            ))}
          </div>
        ))}
      </motion.div>

      {fade && (
        <>
          <div
            aria-hidden="true"
            style={{ width: fadeWidth, background: `linear-gradient(90deg, ${fade}, transparent)` }}
            className="pointer-events-none absolute inset-y-0 left-0 z-10"
          />
          <div
            aria-hidden="true"
            style={{ width: fadeWidth, background: `linear-gradient(270deg, ${fade}, transparent)` }}
            className="pointer-events-none absolute inset-y-0 right-0 z-10"
          />
        </>
      )}
    </div>
  );
}
