import { useRef } from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Code2,
  Globe,
  Medal,
  Trophy,
  Users,
} from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { achievements } from '../../data/achievements';
import { experiences } from '../../data/experience';
import { leadershipRoles } from '../../data/leadership';
import FoldSend from '../ui/FoldSend';
import { SectionHeading } from '../ui/SectionHeading';

const iconMap = {
  Briefcase,
  Trophy,
  Award,
  Medal,
  Code2,
  Users,
  Globe,
};

// Unified straight-line timeline entries reusing existing verified data files —
// zero separate subheadings, zero invented claims.
function buildTimelineItems() {
  const internships = experiences.map((item) => ({
    id: item.id,
    title: item.organization,
    subtitle: item.position,
    badge: 'Internship',
    duration: item.duration,
    description: null,
    meta: item.technologies || [],
    responsibilities: item.responsibilities || [],
    outcome: item.outcome,
    emptyNote:
      item.responsibilities?.length === 0
        ? 'Duration, responsibilities, technologies, and outcomes are configurable in src/data/experience.js once confirmed.'
        : null,
    link: null,
    linkLabel: null,
    icon: 'Briefcase',
    accent: '#3fe9ff',
  }));

  const milestones = achievements.map((item) => ({
    id: item.id,
    title: item.organization ? `${item.title} — ${item.organization}` : item.title,
    subtitle: item.problemCount ? item.problemCount : item.result,
    badge: item.category,
    duration: null,
    description: item.description,
    meta: item.meta || [],
    responsibilities: [],
    outcome: null,
    emptyNote: null,
    link: item.link,
    linkLabel: item.linkLabel || 'View Profile',
    icon: item.icon || 'Trophy',
    accent: item.featured ? '#3fe9ff' : '#818cf8',
  }));

  const community = leadershipRoles.map((item) => ({
    id: item.id,
    title: item.organization,
    subtitle: item.role,
    badge: 'Extracurricular',
    duration: item.duration,
    description: item.description,
    meta: [],
    responsibilities: [],
    outcome: null,
    emptyNote: null,
    link: null,
    linkLabel: null,
    icon: item.icon || 'Users',
    accent: '#34d399',
  }));

  return [...internships, ...milestones, ...community];
}

export function Experience() {
  const timelineRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const items = buildTimelineItems();

  // Scroll-linked straight vertical glowing beam animation
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      aria-label="Experience"
      className="relative isolate overflow-hidden border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="orb-float pointer-events-none absolute -left-32 top-1/4 z-0 h-80 w-80 rounded-full blur-[120px]"
        style={{ background: 'var(--glow-accent)' }}
      />
      <div
        aria-hidden="true"
        className="orb-float-delayed pointer-events-none absolute -right-28 bottom-1/4 z-0 h-80 w-80 rounded-full blur-[120px]"
        style={{ background: 'var(--glow-secondary)' }}
      />

      <div className="section-container relative z-10">
        <SectionHeading
          index="06"
          eyebrow="Experience"
          title="Experience"
        />

        {/* Single continuous straight vertical line with row-by-row horizontal cards */}
        <div ref={timelineRef} className="relative pl-9 sm:pl-14">
          {/* Static background guide rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-[var(--border-subtle)] sm:left-[15px]"
          />

          {/* Scroll-driven animated glowing beam */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReducedMotion ? 1 : lineScaleY,
              transformOrigin: 'top center',
              background:
                'linear-gradient(180deg, #3fe9ff 0%, #818cf8 55%, #34d399 100%)',
              boxShadow: '0 0 14px rgba(63, 233, 255, 0.55)',
            }}
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full sm:left-[15px]"
          />

          <div className="space-y-5 sm:space-y-6">
            {items.map((item, idx) => {
              const Icon = iconMap[item.icon] ?? Briefcase;

              return (
                <motion.article
                  key={item.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: 26 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.48,
                    delay: prefersReducedMotion ? 0 : Math.min(idx * 0.04, 0.16),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                >
                  {/* Straight connector tick from vertical line to horizontal card */}
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: `${item.accent}70` }}
                    className="absolute -left-[25px] top-8 hidden h-[2px] w-6 sm:block sm:-left-[39px] sm:w-9"
                  />

                  {/* Glowing node dot centered directly on the vertical line */}
                  <span
                    aria-hidden="true"
                    style={{
                      borderColor: item.accent,
                      boxShadow: `0 0 12px ${item.accent}99`,
                    }}
                    className="absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[var(--bg-primary)] sm:-left-[47px]"
                  >
                    <span
                      style={{ backgroundColor: item.accent }}
                      className="h-1.5 w-1.5 rounded-full"
                    />
                  </span>

                  {/* Wide Horizontal Timeline Card */}
                  <div className="glass-card theme-surface group flex flex-col gap-4 rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-accent)] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:rounded-3xl sm:p-6">
                    {/* Left cluster: Icon + Text Details */}
                    <div className="flex min-w-0 flex-1 items-start gap-4">
                      <div
                        style={{
                          borderColor: `${item.accent}44`,
                          color: item.accent,
                        }}
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-[var(--bg-tertiary)] transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12 sm:rounded-2xl"
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
                            {item.title}
                          </h3>
                          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                            {item.badge}
                          </span>
                        </div>

                        <p
                          style={{ color: item.accent }}
                          className="mt-0.5 text-sm font-medium"
                        >
                          {item.subtitle}
                        </p>

                        {item.description ? (
                          <p className="font-seasons mt-2.5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.08rem]">
                            {item.description}
                          </p>
                        ) : null}

                        {item.responsibilities.length > 0 ? (
                          <ul className="mt-3 space-y-1.5">
                            {item.responsibilities.map((resp) => (
                              <li
                                key={resp}
                                className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#3fe9ff]"
                                  aria-hidden="true"
                                />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}

                        {item.emptyNote ? (
                          <p className="mt-2.5 text-xs text-[var(--text-secondary)]/85">
                            {item.emptyNote}
                          </p>
                        ) : null}

                        {item.meta.length > 0 ? (
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {item.meta.map((tag) => (
                              <li
                                key={tag}
                                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        ) : null}

                        {item.outcome ? (
                          <p className="mt-2.5 text-sm text-[var(--text-secondary)]">
                            {item.outcome}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {/* Right cluster: Optional Duration or Action Button */}
                    {item.duration || item.link ? (
                      <div className="flex shrink-0 items-center sm:flex-col sm:items-end">
                        {item.duration ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
                            <Calendar className="h-3.5 w-3.5 text-[#3fe9ff]" aria-hidden="true" />
                            <span>{item.duration}</span>
                          </span>
                        ) : null}
                        {item.link ? (
                          <FoldSend
                            label={item.linkLabel}
                            pendingLabel="Opening"
                            successLabel="Opened"
                            width={138}
                            height={38}
                            radius={999}
                            onSend={() => {
                              window.open(item.link, '_blank', 'noopener,noreferrer');
                            }}
                          />
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
