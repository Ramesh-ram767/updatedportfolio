import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  PenTool,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { skillCategories } from '../../data/skills';
import { SectionHeading } from '../ui/SectionHeading';
import { TechIcon } from '../ui/TechIcon';
import { TiltCard3D } from '../ui/TiltCard3D';

const categoryIcons = {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  PenTool,
  Wrench,
  Sparkles,
};

export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="relative isolate overflow-hidden border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      {/* Animated subtle background grid + floating glow orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="skills-grid-3d" />
        <div
          className="orb-float-delayed absolute -right-28 top-16 h-80 w-80 rounded-full blur-[120px]"
          style={{ background: 'var(--glow-secondary)' }}
        />
        <div
          className="orb-float absolute -left-24 bottom-12 h-72 w-72 rounded-full blur-[120px]"
          style={{ background: 'var(--glow-accent)' }}
        />
      </div>

      <div className="section-container relative z-10">
        <SectionHeading
          index="03"
          eyebrow="Technical Skills"
          title="Technologies & Tools I Work With"
        />

        {/* Symmetrical 2-column grid (8 categories = 4 balanced rows) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.icon] ?? Code2;

            return (
              <motion.div
                key={category.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0.15, y: 30, rotateX: 8, scale: 0.96 }
                }
                whileInView={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0, scale: 1 }
                    : {
                        opacity: [0.2, 1, 0.72, 1],
                        y: 0,
                        rotateX: 0,
                        scale: 1,
                      }
                }
                // once: false triggers smooth blink entrance on BOTH scroll down & scroll up!
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.68,
                  delay: prefersReducedMotion ? 0 : (idx % 2) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ perspective: '900px' }}
              >
                <TiltCard3D
                  maxTilt={7}
                  className="uiverse-liger-skill-card skills-card-blink glass-card theme-surface group flex h-full flex-col overflow-hidden rounded-3xl p-6 hover:border-[var(--border-accent)] hover:shadow-[0_24px_48px_-20px_var(--glow-accent)] sm:p-7"
                >
                  {/* Uiverse.io by Smit-Prajapati — floating 3D concentric circles */}
                  <div className="uiverse-liger-logo" aria-hidden="true">
                    <span className="uiverse-liger-circle uiverse-liger-circle1" />
                    <span className="uiverse-liger-circle uiverse-liger-circle2" />
                    <span className="uiverse-liger-circle uiverse-liger-circle3" />
                    <span className="uiverse-liger-circle uiverse-liger-circle4" />
                    <span className="uiverse-liger-circle uiverse-liger-circle5" />
                  </div>

                  {/* Hover top shimmer */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, #3fe9ff, var(--accent-secondary), transparent)',
                    }}
                  />

                  {/* Layered 3D header with pulsing lightning dot at top right */}
                  <div className="depth-lg relative flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 pr-4">
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] text-[var(--accent-secondary)] shadow-sm transition-all duration-200 group-hover:scale-110 group-hover:border-[var(--border-accent)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                          {category.title}
                        </h3>
                        <p className="font-seasons mt-1.5 text-[1rem] leading-relaxed text-[var(--text-secondary)]">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    <span
                      className="lightning-dot mt-1.5 mr-1 shrink-0"
                      aria-hidden="true"
                    >
                      <span className="lightning-dot-ring" />
                      <span className="lightning-dot-core" />
                    </span>
                  </div>

                  {/* Pill-shaped (50% end radius / rounded-full) skill name tiles */}
                  <ul
                    className="depth-md relative mt-6 flex flex-wrap gap-2.5"
                    aria-label={`${category.title} skills`}
                  >
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="theme-surface inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/92 py-2 pl-2.5 pr-4 text-xs font-medium text-[var(--text-primary)] shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[#3fe9ff]/60 hover:bg-[var(--bg-tertiary)] sm:text-[13px]"
                      >
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--bg-tertiary)]/90">
                          <TechIcon id={skill.icon} className="h-4 w-4" />
                        </span>
                        <span className="whitespace-nowrap">{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
