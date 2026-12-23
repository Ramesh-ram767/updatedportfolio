import { useEffect } from 'react';
import {
  CheckCircle2,
  Compass,
  ScanEye,
  Sparkles,
  Sprout,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import FoldSend from '../ui/FoldSend';

const placeholderIconMap = {
  Sprout,
  ScanEye,
  Sparkles,
  Compass,
};

export function ProjectModal({ project, onClose }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const FallbackIcon = project ? placeholderIconMap[project.placeholderIcon] ?? Sparkles : Sparkles;

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="glass-card theme-surface relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-[var(--border-accent)] bg-[var(--bg-secondary)] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)]"
          >
            {/* Header bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/92 px-6 py-4 backdrop-blur-md sm:px-7">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[var(--border-accent)] bg-[var(--bg-tertiary)] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                    {project.category}
                  </span>
                  {project.status ? (
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tertiary)]/60 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                      {project.status}
                    </span>
                  ) : null}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 truncate text-xl font-bold text-[var(--text-primary)] sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="theme-surface inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:border-[var(--border-accent)] hover:text-[#3fe9ff] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-6 sm:p-7">
              {/* Thumbnail / screenshot area */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-secondary)] text-[#3fe9ff]">
                      <FallbackIcon className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {project.title}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Project screenshot will be added once supplied.
                    </p>
                  </div>
                )}
              </div>

              {/* Overview */}
              <div>
                <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                  Overview
                </h4>
                <p className="font-seasons mt-2 text-lg leading-relaxed text-[var(--text-primary)]/95">
                  {project.overview || project.description}
                </p>
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)]/40 p-4">
                  <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                    Problem Statement
                  </h4>
                  <p className="font-seasons mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)]/40 p-4">
                  <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                    Solution
                  </h4>
                  <p className="font-seasons mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Main Features */}
              {project.features?.length ? (
                <div>
                  <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                    Main Features
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3fe9ff]" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Contribution */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)]/30 p-4">
                <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                  My Contribution
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.contribution}
                </p>
              </div>

              {/* Full Technology Stack */}
              <div>
                <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                  Technologies Used
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons (always visible; shows Retry/Link Soon when URL not set yet) */}
              <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                <FoldSend
                  label="Live Demo"
                  pendingLabel="Opening"
                  successLabel="Opened"
                  retryLabel="Link Soon"
                  width={142}
                  height={44}
                  radius={999}
                  onSend={() => {
                    if (project.liveUrl) {
                      window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
                    } else {
                      throw new Error('Live Demo link pending');
                    }
                  }}
                />
                <FoldSend
                  label="GitHub"
                  pendingLabel="Opening"
                  successLabel="Opened"
                  retryLabel="Link Soon"
                  width={122}
                  height={44}
                  radius={999}
                  onSend={() => {
                    if (project.githubUrl) {
                      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
                    } else {
                      throw new Error('GitHub link pending');
                    }
                  }}
                />
                <FoldSend
                  label="LinkedIn"
                  pendingLabel="Opening"
                  successLabel="Opened"
                  retryLabel="Link Soon"
                  width={132}
                  height={44}
                  radius={999}
                  onSend={() => {
                    if (project.linkedinUrl) {
                      window.open(project.linkedinUrl, '_blank', 'noopener,noreferrer');
                    } else {
                      throw new Error('LinkedIn link pending');
                    }
                  }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
