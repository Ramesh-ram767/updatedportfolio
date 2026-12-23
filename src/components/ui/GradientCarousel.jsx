import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

/**
 * Full-width 3D Gradient Carousel with crisp spacing between cards,
 * dynamic ambient background tinting, touch swipe, and mouse-wheel
 * horizontal scrolling across the parent section.
 */
export function GradientCarousel({
  items = [],
  renderCard,
  onActiveChange,
  wheelContainerRef,
}) {
  const initialIndex = Math.floor(Math.max(items.length - 1, 0) / 2);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const activeIndexRef = useRef(initialIndex);
  const wheelLockRef = useRef(false);
  const wheelTimerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const touchStartX = useRef(null);
  const total = items.length;

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    onActiveChange?.(items[activeIndex], activeIndex);
  }, [activeIndex, items, onActiveChange]);

  useEffect(() => () => clearTimeout(wheelTimerRef.current), []);

  const goTo = useCallback(
    (next) => {
      if (total === 0) return;
      const clamped = Math.max(0, Math.min(next, total - 1));
      activeIndexRef.current = clamped;
      setActiveIndex(clamped);
    },
    [total]
  );

  // Native non-passive wheel listener attached to the Certifications section:
  //   Cursor UP scroll (deltaY < 0)   -> move RIGHT (next card)
  //   Cursor DOWN scroll (deltaY > 0) -> move LEFT  (previous card)
  // Releases cleanly to vertical page scrolling at either end.
  useEffect(() => {
    const target = wheelContainerRef?.current;
    if (!target || total <= 1) return undefined;

    const handleWheel = (event) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      if (Math.abs(event.deltaY) < 4) return;

      const current = activeIndexRef.current;
      const atLeftEnd = current <= 0;
      const atRightEnd = current >= total - 1;

      if (event.deltaY < 0) {
        if (atRightEnd) return;
        event.preventDefault();
        if (wheelLockRef.current) return;
        wheelLockRef.current = true;
        goTo(current + 1);
      } else {
        if (atLeftEnd) return;
        event.preventDefault();
        if (wheelLockRef.current) return;
        wheelLockRef.current = true;
        goTo(current - 1);
      }

      clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = setTimeout(() => {
        wheelLockRef.current = false;
      }, 480);
    };

    target.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      target.removeEventListener('wheel', handleWheel);
    };
  }, [goTo, total, wheelContainerRef]);

  if (total === 0) return null;

  return (
    <div className="relative w-full">
      {/* Full-width 3D Perspective Stage — wide spacing prevents overlap */}
      <div
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = endX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) > 40) {
            goTo(delta < 0 ? activeIndex + 1 : activeIndex - 1);
          }
        }}
        style={{ perspective: '1400px' }}
        className="relative flex min-h-[450px] w-full items-center justify-center overflow-hidden sm:min-h-[490px] lg:min-h-[520px]"
      >
        {items.map((item, idx) => {
          const offset = idx - activeIndex;
          const absOffset = Math.abs(offset);
          const isActive = offset === 0;
          const isVisible = absOffset <= 1;

          // Generous horizontal spacing so large cards sit cleanly separated
          const xPercent = offset * 110;
          const rotateY = offset * -16;
          const scale = isActive ? 1 : 0.88;
          const zIndex = isActive ? 30 : 20 - absOffset;
          const opacity = isActive ? 1 : isVisible ? 0.62 : 0;

          return (
            <motion.div
              key={item.id}
              onClick={() => {
                if (!isActive) goTo(idx);
              }}
              aria-hidden={!isVisible}
              initial={false}
              animate={
                prefersReducedMotion
                  ? {
                      x: `${xPercent}%`,
                      scale,
                      opacity,
                    }
                  : {
                      x: `${xPercent}%`,
                      rotateY,
                      scale,
                      opacity,
                    }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.52,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                zIndex,
                transformStyle: 'preserve-3d',
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
              className={`absolute w-[90vw] max-w-[620px] sm:w-[540px] lg:w-[620px] ${
                isActive ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              {renderCard(item, isActive)}
            </motion.div>
          );
        })}
      </div>

      {/* Controls: Prev / Dots / Next */}
      <div className="mt-6 flex items-center justify-center gap-4 sm:mt-8">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous certificate"
          className="theme-surface inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--border-accent)] hover:text-[#3fe9ff] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`View certificate ${idx + 1}: ${item.title}`}
              style={
                idx === activeIndex
                  ? { backgroundColor: item.accent || '#3fe9ff' }
                  : undefined
              }
              className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                idx === activeIndex
                  ? 'w-7'
                  : 'w-2 bg-[var(--border-accent)] hover:bg-[var(--text-secondary)]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          disabled={activeIndex === total - 1}
          aria-label="Next certificate"
          className="theme-surface inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-accent)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] hover:text-[#3fe9ff] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <span className="ml-1 text-xs font-medium tabular-nums text-[var(--text-secondary)]">
          0{activeIndex + 1} / 0{total}
        </span>
      </div>
    </div>
  );
}
