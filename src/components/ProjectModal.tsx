import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Info,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

interface ProjectModalProps {
  project: ProjectItem | null;
  mode: 'case-study' | 'gallery';
  slideIndex: number;
  onSlideChange: (idx: number) => void;
  onClose: () => void;
}

export function ProjectModal({
  project,
  mode,
  slideIndex,
  onSlideChange,
  onClose,
}: ProjectModalProps) {
  const reduced = useReducedMotionSafe();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (
        mode === 'gallery' &&
        project.screenshots &&
        project.screenshots.length > 0
      ) {
        if (e.key === 'ArrowRight') {
          onSlideChange((slideIndex + 1) % project.screenshots.length);
        } else if (e.key === 'ArrowLeft') {
          onSlideChange(
            (slideIndex - 1 + project.screenshots.length) %
              project.screenshots.length
          );
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mode, onClose, onSlideChange, project, slideIndex]);

  const screenshots = project?.screenshots ?? [];
  const activeShot = screenshots[slideIndex] ?? screenshots[0];

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                  {project.status}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-2xl font-bold text-[var(--text-primary)]"
                >
                  {mode === 'gallery'
                    ? `${project.title} — Screenshot gallery`
                    : `${project.title} — Project details`}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {mode === 'gallery' && activeShot ? (
              <div>
                <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#0c1110]">
                  <img
                    src={activeShot.src}
                    alt={activeShot.alt}
                    className="max-h-[60vh] w-full object-contain"
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {activeShot.caption}
                    </p>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      Slide {slideIndex + 1} of {screenshots.length}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onSlideChange(
                          (slideIndex - 1 + screenshots.length) %
                            screenshots.length
                        )
                      }
                      aria-label="Previous screenshot"
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSlideChange((slideIndex + 1) % screenshots.length)
                      }
                      aria-label="Next screenshot"
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {project.disclaimer ? (
                  <p className="mt-4 flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-3 text-xs text-[var(--text-secondary)]">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>{project.disclaimer}</span>
                  </p>
                ) : null}
              </div>
            ) : (
              <div className="space-y-6">
                {activeShot ? (
                  <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#0c1110]">
                    <img
                      src={activeShot.src}
                      alt={activeShot.alt}
                      className="max-h-72 w-full object-cover object-top"
                    />
                  </div>
                ) : null}

                {project.caseStudy ? (
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                        Problem context
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.caseStudy.problem}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                        Direction & design
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.caseStudy.solution}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>
                )}

                {project.caseStudy?.approach ? (
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                      Key workflow
                    </h4>
                    <ol className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                      {project.caseStudy.approach.map((step, i) => (
                        <li key={step} className="flex items-start gap-2.5">
                          <span className="mt-0.5 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                            0{i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.caseStudy?.limitations || project.disclaimer ? (
                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-[var(--text-primary)]">
                    <p className="font-mono font-semibold uppercase tracking-wider text-[var(--status-warn)]">
                      Status & limitations
                    </p>
                    <p className="mt-1.5 text-[var(--text-secondary)]">
                      {project.caseStudy?.limitations ?? project.disclaimer}
                    </p>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition hover:brightness-105"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>View GitHub repository</span>
                    </a>
                  ) : null}
                  {project.externalUrl ? (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition hover:brightness-105"
                    >
                      <span>{project.externalLabel ?? 'Visit website'}</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
