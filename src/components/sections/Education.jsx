import { Calendar } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { educationTree } from '../../data/education';
import { SectionHeading } from '../ui/SectionHeading';

export function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-label="Education"
      className="relative isolate overflow-hidden border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="orb-float pointer-events-none absolute -left-24 bottom-10 z-0 h-80 w-80 rounded-full blur-[120px]"
        style={{ background: 'var(--glow-accent)' }}
      />
      <div
        aria-hidden="true"
        className="orb-float-delayed pointer-events-none absolute -right-24 top-20 z-0 h-72 w-72 rounded-full blur-[120px]"
        style={{ background: 'var(--glow-secondary)' }}
      />

      <div className="section-container relative z-10">
        <SectionHeading
          index="07"
          eyebrow="Education"
          title="Academic Background"
        />

        {/* TREE FLOW DIAGRAM */}
        <div className="relative mx-auto flex flex-col items-center">
          {/* ROOT NODE */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 inline-flex items-center gap-3 rounded-full border border-[#3fe9ff]/60 bg-[var(--bg-secondary)] px-6 py-3 shadow-[0_0_28px_-10px_rgba(63,233,255,0.55)]"
          >
            <span className="lightning-dot" aria-hidden="true">
              <span className="lightning-dot-ring" />
              <span className="lightning-dot-core" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-primary)] sm:text-sm">
              Education Flow
            </span>
          </motion.div>

          {/* DESKTOP CURVED SVG TREE BRANCHES */}
          <div aria-hidden="true" className="relative hidden h-20 w-full max-w-5xl lg:block">
            <svg
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id="edu-branch-left" x1="50%" y1="0%" x2="16%" y2="100%">
                  <stop offset="0%" stopColor="#3fe9ff" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#3fe9ff" stopOpacity="0.55" />
                </linearGradient>
                <linearGradient id="edu-branch-mid" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#3fe9ff" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#818cf8" stopOpacity="0.65" />
                </linearGradient>
                <linearGradient id="edu-branch-right" x1="50%" y1="0%" x2="84%" y2="100%">
                  <stop offset="0%" stopColor="#3fe9ff" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#34d399" stopOpacity="0.6" />
                </linearGradient>
              </defs>

              <path
                d="M 500 0 C 500 55, 166 35, 166 100"
                fill="none"
                stroke="url(#edu-branch-left)"
                strokeWidth="2.4"
                strokeDasharray="6 4"
                className="holo-connector-line"
              />
              <path
                d="M 500 0 L 500 100"
                fill="none"
                stroke="url(#edu-branch-mid)"
                strokeWidth="2.4"
                strokeDasharray="6 4"
                className="holo-connector-line"
              />
              <path
                d="M 500 0 C 500 55, 834 35, 834 100"
                fill="none"
                stroke="url(#edu-branch-right)"
                strokeWidth="2.4"
                strokeDasharray="6 4"
                className="holo-connector-line"
              />

              <circle cx="500" cy="4" r="5" fill="#3fe9ff" />
              <circle cx="166" cy="96" r="4.5" fill="#3fe9ff" />
              <circle cx="500" cy="96" r="4.5" fill="#818cf8" />
              <circle cx="834" cy="96" r="4.5" fill="#34d399" />
            </svg>
          </div>

          {/* Mobile / Tablet vertical trunk stem */}
          <div
            aria-hidden="true"
            className="h-8 w-[2px] bg-gradient-to-b from-[#3fe9ff] to-[#3fe9ff]/30 lg:hidden"
          />

          {/* 3 TREE BRANCH CARDS */}
          <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
            {educationTree.map((node, idx) => (
              <motion.div
                key={node.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 26, scale: 0.96 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.48,
                  delay: prefersReducedMotion ? 0 : idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-center"
              >
                <article
                  style={{ borderColor: `${node.accent}66` }}
                  className="glass-card theme-surface group relative flex w-full flex-1 flex-col justify-between rounded-3xl border p-6 transition-all duration-200 hover:-translate-y-1 sm:p-7"
                >
                  <div>
                    {/* TOP ROW: Institution Logo (top-left) + Duration/Status (top-right) */}
                    <div className="flex items-start justify-between gap-3">
                      <div
                        style={{ borderColor: `${node.accent}55` }}
                        className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border shadow-md sm:h-16 sm:w-16"
                      >
                        <img
                          src={node.logo}
                          alt={node.logoAlt}
                          loading="lazy"
                          className={`h-full w-full ${node.logoFit}`}
                        />
                      </div>

                      <div className="flex flex-col items-end gap-1.5">
                        <span
                          style={{ borderColor: `${node.accent}44`, color: node.accent }}
                          className="inline-flex items-center gap-1.5 rounded-full border bg-[var(--bg-tertiary)]/80 px-3 py-1 text-[11px] font-medium"
                        >
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          <span>{node.period}</span>
                        </span>
                        {node.status ? (
                          <span className="rounded-full border border-[#3fe9ff]/40 bg-[#3fe9ff]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#3fe9ff]">
                            {node.status}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <p
                      style={{ color: node.accent }}
                      className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em]"
                    >
                      {node.level}
                    </p>

                    <h3 className="mt-1.5 text-xl font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-2xl">
                      {node.institution}
                    </h3>

                    <p className="font-seasons mt-2 text-[1.06rem] leading-relaxed text-[var(--text-secondary)]">
                      {node.degree}
                    </p>

                    {node.details?.length ? (
                      <dl className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-3.5 text-xs sm:text-[13px]">
                        {node.details.map((row) => (
                          <div key={row.label} className="flex items-start justify-between gap-3">
                            <dt className="shrink-0 font-medium text-[var(--text-secondary)]">
                              {row.label}
                            </dt>
                            <dd className="text-right font-medium text-[var(--text-primary)]">
                              {row.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                  </div>

                  {/* Score pill */}
                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                    <span className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                      {node.scoreLabel}
                    </span>
                    <span
                      style={{ borderColor: `${node.accent}55`, color: node.accent }}
                      className="rounded-full border bg-[var(--bg-tertiary)] px-3.5 py-1 text-sm font-bold"
                    >
                      {node.score}
                    </span>
                  </div>
                </article>

                {/* Vertical stem down to sub-leaves */}
                <div
                  aria-hidden="true"
                  style={{ backgroundColor: `${node.accent}60` }}
                  className="h-5 w-[2px]"
                />

                {/* Sub-leaf nodes */}
                <ul
                  aria-label={`${node.level} highlights`}
                  className="flex flex-wrap justify-center gap-2"
                >
                  {node.leaves.map((leaf) => (
                    <li
                      key={leaf}
                      style={{ borderColor: `${node.accent}40` }}
                      className="rounded-full border bg-[var(--bg-secondary)]/85 px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      {leaf}
                    </li>
                  ))}
                </ul>

                {/* Mobile/Tablet stacked stem */}
                {idx < educationTree.length - 1 ? (
                  <div
                    aria-hidden="true"
                    className="mt-5 h-6 w-[2px] bg-[var(--border-accent)]/60 lg:hidden"
                  />
                ) : null}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
