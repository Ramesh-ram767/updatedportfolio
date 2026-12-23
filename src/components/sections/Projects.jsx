import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  ScanEye,
  Sparkles,
  Sprout,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { projects } from '../../data/projects';
import { DepthCard } from '../ui/DepthCard';
import FoldSend from '../ui/FoldSend';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectModal } from './ProjectModal';

const placeholderIconMap = {
  Sprout,
  ScanEye,
  Sparkles,
  Compass,
};

function ProjectCard({ project, index, isActive, onOpenDetails }) {
  const [showAllTech, setShowAllTech] = useState(false);
  const [pendingNotice, setPendingNotice] = useState('');
  const prefersReducedMotion = useReducedMotion();
  const FallbackIcon = placeholderIconMap[project.placeholderIcon] ?? Sparkles;

  const visibleLimit = 4;
  const hasMoreTech = project.technologies.length > visibleLimit;
  const displayedTech = showAllTech
    ? project.technologies
    : project.technologies.slice(0, visibleLimit);
  const hiddenCount = project.technologies.length - visibleLimit;

  const handleLinkClick = (label, url) => {
    if (url) {
      setPendingNotice('');
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setPendingNotice(`${label} link pending — share the URL to activate.`);
    throw new Error(`${label} URL not configured yet`);
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 36 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              scale: isActive ? 1 : 0.965,
              opacity: isActive ? 1 : 0.72,
            }
      }
      transition={{
        duration: prefersReducedMotion ? 0 : 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="w-[94vw] shrink-0 snap-center sm:w-[92vw] lg:w-full"
    >
      <DepthCard
        maxTilt={4}
        className="glass-card theme-surface group overflow-hidden rounded-[2rem] border-[var(--border-subtle)] hover:border-[var(--border-accent)] hover:shadow-[0_28px_60px_-24px_rgba(0,0,0,0.65)]"
      >
        {/* Subtle top accent line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(63,233,255,0.75), var(--accent-secondary), transparent)',
          }}
        />

        {/* Large full-width split card: LEFT = Project Thumbnail, RIGHT = Project Details */}
        <div className="grid min-h-[400px] grid-cols-1 items-stretch gap-5 p-4 sm:min-h-[480px] sm:gap-8 sm:p-8 lg:min-h-[540px] lg:grid-cols-12 lg:gap-12 lg:p-10">
          {/* LEFT: Project Thumbnail */}
          <div className="depth-md lg:col-span-6">
            <button
              type="button"
              onClick={() => onOpenDetails(project)}
              aria-label={`Inspect ${project.title} details`}
              className="group/thumb relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] text-left transition-colors duration-200 hover:border-[var(--border-accent)] lg:aspect-auto lg:h-full lg:min-h-[450px] cursor-pointer"
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} thumbnail`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-[1.03]"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden p-6 text-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)',
                      backgroundSize: '32px 32px',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl"
                    style={{ background: 'rgba(63, 233, 255, 0.12)' }}
                  />
                  <div className="relative inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-secondary)] text-[#3fe9ff] shadow-lg transition-transform duration-300 group-hover/thumb:scale-110">
                    <FallbackIcon className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <div className="relative">
                    <p className="text-sm font-semibold tracking-wide text-[var(--text-primary)]">
                      {project.title}
                    </p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                      {project.status} · Screenshot Pending
                    </p>
                  </div>
                </div>
              )}
            </button>
          </div>

          {/* RIGHT: Project Details */}
          <div className="depth-sm flex flex-col justify-center gap-6 lg:col-span-6 lg:py-4">
            <div>
              {/* Index + Category badge */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-semibold tracking-widest text-[#3fe9ff]">
                  0{index + 1}
                </span>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tertiary)]/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)] sm:text-[11px]">
                  {project.category}
                  {project.status === 'Prototype' ? ' · Prototype' : ''}
                </span>
              </div>

              {/* Project Title */}
              <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:mt-4 sm:text-4xl">
                {project.title}
              </h3>

              {/* 2–3 line description in The Seasons (Cormorant Garamond fallback) */}
              <p className="font-seasons mt-2.5 line-clamp-3 text-base leading-relaxed text-[var(--text-secondary)] sm:mt-3.5 sm:text-[1.25rem]">
                {project.description}
              </p>

              {/* Tech Stack Badges (4 shown by default, +more toggle if > 4) */}
              <ul
                className="mt-5 flex flex-wrap items-center gap-2"
                aria-label={`${project.title} technologies`}
              >
                {displayedTech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tertiary)]/75 px-3 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)]"
                  >
                    {tech}
                  </li>
                ))}
                {hasMoreTech ? (
                  <li>
                    <button
                      type="button"
                      onClick={() => setShowAllTech((prev) => !prev)}
                      className="theme-surface rounded-full border border-[var(--border-accent)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-semibold text-[#3fe9ff] transition-colors hover:bg-[var(--bg-tertiary)] cursor-pointer"
                    >
                      {showAllTech ? 'Show less' : `+${hiddenCount} more`}
                    </button>
                  </li>
                ) : null}
              </ul>
            </div>

            {/* Action Buttons: View Details + Live Demo + GitHub + LinkedIn on EVERY card */}
            <div className="space-y-2.5 pt-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenDetails(project)}
                  className="theme-surface inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-sm font-medium text-[var(--bg-primary)] transition-transform duration-150 hover:scale-[1.03] hover:opacity-92 cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <FoldSend
                  label="Live Demo"
                  pendingLabel="Opening"
                  successLabel="Opened"
                  retryLabel="Link Soon"
                  width={138}
                  height={42}
                  radius={999}
                  onSend={() => handleLinkClick('Live Demo', project.liveUrl)}
                />

                <FoldSend
                  label="GitHub"
                  pendingLabel="Opening"
                  successLabel="Opened"
                  retryLabel="Link Soon"
                  width={118}
                  height={42}
                  radius={999}
                  onSend={() => handleLinkClick('GitHub', project.githubUrl)}
                />

                <FoldSend
                  label="LinkedIn"
                  pendingLabel="Opening"
                  successLabel="Opened"
                  retryLabel="Link Soon"
                  width={128}
                  height={42}
                  radius={999}
                  onSend={() => handleLinkClick('LinkedIn', project.linkedinUrl)}
                />
              </div>

              {pendingNotice ? (
                <p role="status" className="text-xs text-[var(--text-secondary)]">
                  {pendingNotice}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </DepthCard>
    </motion.article>
  );
}

export function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const wheelLockRef = useRef(false);
  const wheelTimerRef = useRef(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => () => clearTimeout(wheelTimerRef.current), []);

  const scrollToProject = useCallback((targetIdx) => {
    const clamped = Math.max(0, Math.min(targetIdx, projects.length - 1));
    activeIndexRef.current = clamped;
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[clamped];
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, []);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Infinity;
    Array.from(track.children).forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(center - childCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    activeIndexRef.current = closestIdx;
    setActiveIndex(closestIdx);
  };

  // Native non-passive wheel listener attached to the entire Projects section
  // so wheel scrolling works seamlessly across the full max-width cards:
  //   Cursor UP scroll (deltaY < 0)   -> move RIGHT (next project card)
  //   Cursor DOWN scroll (deltaY > 0) -> move LEFT  (previous project card)
  // Once at either end, vertical scroll releases naturally into the adjacent section.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || selectedProject) return undefined;

    const handleWheel = (event) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      if (Math.abs(event.deltaY) < 4) return;

      const current = activeIndexRef.current;
      const atLeftEnd = current <= 0;
      const atRightEnd = current >= projects.length - 1;

      if (event.deltaY < 0) {
        if (atRightEnd) return;
        event.preventDefault();
        if (wheelLockRef.current) return;
        wheelLockRef.current = true;
        scrollToProject(current + 1);
      } else {
        if (atLeftEnd) return;
        event.preventDefault();
        if (wheelLockRef.current) return;
        wheelLockRef.current = true;
        scrollToProject(current - 1);
      }

      clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = setTimeout(() => {
        wheelLockRef.current = false;
      }, 480);
    };

    section.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      section.removeEventListener('wheel', handleWheel);
    };
  }, [scrollToProject, selectedProject]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-label="Featured Projects"
      className="relative isolate overflow-hidden border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle obsidian/cyan depth orb */}
      <div
        aria-hidden="true"
        className="orb-float pointer-events-none absolute -right-32 top-1/3 z-0 h-80 w-80 rounded-full blur-[120px]"
        style={{ background: 'rgba(63, 233, 255, 0.07)' }}
      />

      <div className="relative z-10 w-full px-4 sm:px-8">
        {/* Header Row + Left/Right Carousel Controls */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            index="05"
            eyebrow="Featured Projects"
            title="Projects"
          />

          <div className="mb-8 flex items-center gap-2.5 sm:mb-12">
            <button
              type="button"
              onClick={() => scrollToProject(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="theme-surface inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--border-accent)] hover:text-[#3fe9ff] disabled:cursor-not-allowed disabled:opacity-40 sm:h-11 sm:w-11 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToProject(activeIndex + 1)}
              disabled={activeIndex === projects.length - 1}
              aria-label="Next project"
              className="theme-surface inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-accent)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] hover:text-[#3fe9ff] disabled:cursor-not-allowed disabled:opacity-40 sm:h-11 sm:w-11 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Full-Width Single Horizontal Scrollable Row with Snap + Left-to-Right Motion */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="projects-scroll-track flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pt-2"
        >
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              isActive={idx === activeIndex}
              onOpenDetails={setSelectedProject}
            />
          ))}
        </div>

        {/* Pagination Dots + Counter */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="flex items-center gap-2">
            {projects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                aria-label={`View project ${idx + 1}: ${project.title}`}
                onClick={() => scrollToProject(idx)}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-7 bg-[#3fe9ff]'
                    : 'w-2 bg-[var(--border-accent)] hover:bg-[var(--text-secondary)]'
                }`}
              />
            ))}
          </div>
          <span className="ml-2 text-xs font-medium text-[var(--text-secondary)]">
            0{activeIndex + 1} / 0{projects.length}
          </span>
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
