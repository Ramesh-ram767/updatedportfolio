import { motion } from 'motion/react';

export function InfoMarker({
  marker,
  isActive,
  onSelect,
  visible,
  prefersReducedMotion,
  isCompact = false,
}) {
  const pos = isCompact ? marker.mobilePos : marker.desktopPos;
  const positionStyle = {};
  if (pos.left) positionStyle.left = pos.left;
  if (pos.right) positionStyle.right = pos.right;
  if (pos.top) positionStyle.top = pos.top;
  if (pos.bottom) positionStyle.bottom = pos.bottom;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(marker.id)}
      aria-pressed={isActive}
      aria-label={`Open ${marker.label}`}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
      animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{
        ...positionStyle,
        borderColor: isActive ? marker.color : `${marker.color}66`,
        color: isActive ? marker.color : '#f4f4f5',
        boxShadow: isActive ? `0 0 22px ${marker.glow}` : `0 6px 18px -8px rgba(0,0,0,0.7)`,
      }}
      className={`group absolute z-20 inline-flex items-center rounded-full border bg-[#101014]/84 backdrop-blur-md transition-transform duration-200 hover:scale-[1.04] cursor-pointer ${
        isCompact
          ? 'gap-1.5 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] sm:px-3 sm:py-1.5 sm:text-[10px]'
          : 'gap-2.5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em]'
      }`}
    >
      <span
        className={`relative flex shrink-0 items-center justify-center ${
          isCompact ? 'h-2 w-2' : 'h-2.5 w-2.5'
        }`}
      >
        <span
          aria-hidden="true"
          style={{ backgroundColor: `${marker.color}99` }}
          className={`absolute inset-0 rounded-full ${prefersReducedMotion ? '' : 'animate-ping'}`}
        />
        <span
          className={`relative rounded-full ${isCompact ? 'h-1.5 w-1.5' : 'h-2 w-2'}`}
          style={{
            backgroundColor: marker.color,
            boxShadow: `0 0 8px ${marker.color}`,
          }}
        />
      </span>
      <span className="whitespace-nowrap">
        {isCompact ? marker.mobileLabel : marker.label}
      </span>
    </motion.button>
  );
}
