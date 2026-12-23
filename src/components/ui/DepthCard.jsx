import { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

/**
 * Custom DepthCard fallback matching the requested cursor-tracking 3D depth tilt
 * interaction from React Bits Pro ("Depth Card"), built locally with motion/react
 * because REACTBITS_LICENSE_KEY / components.json are not configured in this workspace.
 */
export function DepthCard({
  children,
  className = '',
  maxTilt = 6,
  glareOpacity = 0.14,
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const smoothRotateX = useSpring(rotateX, { stiffness: 220, damping: 24, mass: 0.7 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 220, damping: 24, mass: 0.7 });

  const glareBg = useMotionTemplate`radial-gradient(460px circle at ${glareX}% ${glareY}%, rgba(63, 233, 255, ${glareOpacity}), rgba(255, 255, 255, 0.06) 35%, transparent 72%)`;

  const handleMouseMove = (event) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateY.set((px - 0.5) * maxTilt * 2);
    rotateX.set((0.5 - py) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: '1300px' }} className="w-full">
      <motion.div
        ref={ref}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`relative will-change-transform ${className}`}
      >
        {/* Cursor-tracking layered glass depth glare */}
        {!prefersReducedMotion ? (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
            style={{
              background: glareBg,
              opacity: hovered ? 1 : 0,
            }}
          />
        ) : null}

        {children}
      </motion.div>
    </div>
  );
}
