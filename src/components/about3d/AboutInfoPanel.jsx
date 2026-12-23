import { useEffect } from 'react';
import { Braces, BrainCircuit, Layers, Sprout, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { aboutPanelData } from '../../data/about';
import { SocialIcon } from '../ui/SocialIcon';

const pillarIcons = {
  Layers,
  Braces,
  BrainCircuit,
};

export function AboutInfoPanel({ activeId, onClose }) {
  const prefersReducedMotion = useReducedMotion();
  const data = activeId ? aboutPanelData[activeId] : null;

  useEffect(() => {
    if (!activeId) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeId, onClose]);

  return (
    <AnimatePresence>
      {data ? (
        <motion.div
          key="about-panel-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-info-panel-title"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 28, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.98 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[82vh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-white/15 bg-[#111114]/92 p-6 text-zinc-100 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.9),0_0_40px_-18px_rgba(63,233,255,0.28)] backdrop-blur-xl sm:rounded-3xl sm:p-7"
          >
            {/* Header */}
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span
                  className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: data.accent || '#3fe9ff' }}
                >
                  Marker {data.index}
                </span>
                <h3
                  id="about-info-panel-title"
                  className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl"
                >
                  {data.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-[#3fe9ff] hover:text-[#3fe9ff] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Panel 01 — BASIC INFORMATION (exact existing content from profile.js) */}
            {data.id === 'basic' ? (
              <div className="space-y-5">
                <blockquote className="rounded-2xl border-l-[3px] border-[#3fe9ff] bg-white/[0.04] p-4 sm:p-5">
                  <p className="font-seasons text-lg leading-relaxed text-zinc-100">
                    “{data.quote}”
                  </p>
                </blockquote>

                <dl className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02] px-4">
                  {data.snapshot.map((item) => (
                    <div key={item.label} className="flex items-start justify-between gap-4 py-3">
                      <dt className="shrink-0 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                        {item.label}
                      </dt>
                      <dd className="text-right text-sm font-medium text-zinc-100">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {data.links.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {data.links.map((item) => (
                      <a
                        key={item.id}
                        href={item.url}
                        target={item.id === 'mail' ? undefined : '_blank'}
                        rel={item.id === 'mail' ? undefined : 'noopener noreferrer'}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-[#3fe9ff] hover:text-[#3fe9ff]"
                      >
                        <SocialIcon id={item.id} className="h-4 w-4" />
                        <span>{item.label}</span>
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Panel 02 — FUTURE VISION (exact existing content from profile.js) */}
            {data.id === 'vision' ? (
              <div className="space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#3fe9ff]/35 bg-[#3fe9ff]/10 text-[#3fe9ff]">
                    <Sprout className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#3fe9ff]">
                      {data.eyebrow}
                    </p>
                    <h4 className="mt-1 text-xl font-bold text-white">
                      {data.heading}
                    </h4>
                  </div>
                </div>
                <p className="font-seasons text-lg leading-relaxed text-zinc-300">
                  {data.description}
                </p>
              </div>
            ) : null}

            {/* Panel 03 — MY JOURNEY (exact existing content from profile.js) */}
            {data.id === 'journey' ? (
              <div className="space-y-5">
                <div className="space-y-3.5">
                  {data.paragraphs.map((text, idx) => (
                    <p
                      key={idx}
                      className="font-seasons text-[1.06rem] leading-relaxed text-zinc-300"
                    >
                      {text}
                    </p>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
                  {data.focusAreas.map((area) => {
                    const Icon = pillarIcons[area.icon] ?? Layers;
                    return (
                      <div
                        key={area.id}
                        className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                      >
                        <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-[#3fe9ff]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <h4 className="mt-2.5 text-sm font-semibold text-white">
                          {area.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {area.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
