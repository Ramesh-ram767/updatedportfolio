import { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

/**
 * GPU-accelerated 3D tilt card with cursor-tracking neon spotlight glare.
 * Automatically disables tilt/motion for users preferring reduced motion.
 */
export function TiltCard3D({
  children,
  className = '',
  maxTilt = 8,
  glowColor = 'var(--glow-accent)',
  ...props
}) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const smoothRotateX = useSpring(rotateX, { stiffness: 260, damping: 24, mass: 0.6 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 260, damping: 24, mass: 0.6 });

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${spotX}% ${spotY}%, ${glowColor}, transparent 70%)`;

  const handleMouseMove = (event) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    rotateY.set((relX - 0.5) * maxTilt * 2);
    rotateX.set((0.5 - relY) * maxTilt * 2);
    spotX.set(relX * 100);
    spotY.set(relY * 100);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: '1000px' }} className="h-full">
      <motion.div
        ref={cardRef}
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
        className={`relative h-full will-change-transform ${className}`}
        {...props}
      >
        {/* Cursor-tracking neon spotlight */}
        {!prefersReducedMotion ? (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{
              background: spotlight,
              opacity: hovered ? 1 : 0,
            }}
          />
        ) : null}

        {children}
      </motion.div>
    </div>
  );
}
