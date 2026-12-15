import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  DatabaseBackup,
  Expand,
  FileText,
  Github,
  HardDrive,
  MailWarning,
  Shield,
} from 'lucide-react';
import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectFilterCategory,
  type ProjectItem,
} from '../data/projects';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import { CountUp } from './CountUp';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

function StatusBadge({
  status,
  category,
  reduced,
}: {
  status: string;
  category: ProjectItem['category'];
  reduced: boolean;
}) {
  const badgeClass =
    category === 'implemented'
      ? 'badge-implemented'
      : category === 'research'
        ? 'badge-research'
        : 'badge-concept';

  const dotColor =
    category === 'implemented'
      ? 'bg-emerald-500'
      : category === 'research'
        ? 'bg-amber-500'
        : 'bg-sky-500';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${badgeClass}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${dotColor} ${
          !reduced && category !== 'concept' ? 'animate-pulse' : ''
        }`}
      />
      <span>{status}</span>
    </span>
  );
}

function ProjectCardPreview({ project }: { project: ProjectItem }) {
  switch (project.previewKind) {
    case 'bugnivo':
      return (
        <div className="flex h-44 flex-col justify-between rounded-xl border border-white/10 bg-gradient-to-br from-[#0f1c18] via-[#13251f] to-[#0c1412] p-4 text-white">
          <div className="flex items-center justify-between font-mono text-[11px] text-teal-300/90">
            <span>bugnivo.site</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight">
              BugNivo<span className="text-teal-400">.</span>
            </p>
            <p className="mt-1 font-mono text-[11px] text-slate-300">
              Live external web project
            </p>
          </div>
        </div>
      );
    case 'notes':
      return (
        <div className="flex h-44 flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>Manifest V3 · Local</span>
            </span>
            <span>No API key</span>
          </div>
          <div className="space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
            <div className="flex items-center justify-between text-xs font-medium text-[var(--text-primary)]">
              <span>OS-Notes-Ch4.md</span>
              <span className="font-mono text-[10px] text-[var(--accent-primary)]">
                Export Ready
              </span>
            </div>
            <div className="h-1.5 w-4/5 rounded bg-[var(--accent-soft)]" />
            <div className="h-1.5 w-3/5 rounded bg-[var(--border-subtle)]" />
          </div>
        </div>
      );
    case 'aegis':
      return (
        <div className="flex h-44 flex-col justify-between rounded-xl border border-amber-500/25 bg-[var(--bg-panel)] p-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-[var(--status-warn)]">
            <span className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ILLUSTRATIVE CONCEPT</span>
            </span>
            <span>R&amp;D</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['Scope', 'Evidence', 'Audit'].map((step) => (
              <div
                key={step}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-center"
              >
                <p className="font-mono text-[10px] text-[var(--text-muted)]">
                  Phase
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[var(--text-primary)]">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      );
    case 'servicewatch':
      return (
        <div className="flex h-44 flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>CONCEPT UI</span>
            </span>
            <span>School / SMB</span>
          </div>
          <div className="space-y-2">
            {[
              { name: 'Portal HTTP', state: 'Reachable' },
              { name: 'Local DNS', state: 'Checked' },
            ].map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs"
              >
                <span className="text-[var(--text-primary)]">{row.name}</span>
                <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                  {row.state}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    case 'phishlens':
      return (
        <div className="flex h-44 flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <MailWarning className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>CONCEPT UI</span>
            </span>
            <span>Explainable cues</span>
          </div>
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs">
            <p className="font-medium text-[var(--text-primary)]">
              Why flagged?
            </p>
            <p className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
              • Mismatched reply domain · Urgent CTA
            </p>
          </div>
        </div>
      );
    case 'recoveryready':
      return (
        <div className="flex h-44 flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <DatabaseBackup className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>CONCEPT UI</span>
            </span>
            <span>Restore focus</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-xs">
            <span className="flex items-center gap-2 text-[var(--text-primary)]">
              <HardDrive
                className="h-4 w-4 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>Restore drill status</span>
            </span>
            <span className="font-mono text-[11px] text-[var(--accent-primary)]">
              Verified
            </span>
          </div>
        </div>
      );
    default:
      return null;
  }
}

export function Projects() {
  const reduced = useReducedMotionSafe();
  const [filter, setFilter] = useState<ProjectFilterCategory>('all');
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [modalState, setModalState] = useState<{
    project: ProjectItem;
    mode: 'case-study' | 'gallery';
    slideIndex: number;
  } | null>(null);

  const featured = PROJECTS.find((p) => p.featured);
  const gridProjects = PROJECTS.filter((p) => !p.featured);

  const showFeatured =
    featured && (filter === 'all' || featured.category === filter);
  const filteredGrid =
    filter === 'all'
      ? gridProjects
      : gridProjects.filter((p) => p.category === filter);

  const activeFeaturedShot =
    featured?.screenshots?.[activeShotIndex] ?? featured?.screenshots?.[0];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-panel)]/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Selected work"
            heading="Projects & research."
            subtitle="Implemented prototypes, collaborative web work, ongoing research, and clearly labeled future concepts."
            headingId="projects-heading"
          />

          <div
            role="group"
            aria-label="Filter projects by status"
            className="mb-10 flex flex-wrap gap-2"
          >
            {PROJECT_FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={active}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                    active
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] font-semibold text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {showFeatured && featured ? (
          <Reveal className="mb-8">
            <motion.article
              whileHover={reduced ? undefined : { y: -3 }}
              transition={{ duration: 0.2 }}
              className="surface-card overflow-hidden rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-6">
                  <StatusBadge
                    status={featured.status}
                    category={featured.category}
                    reduced={reduced}
                  />

                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                    {featured.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--accent-primary)] sm:text-sm">
                    {featured.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {featured.description}
                  </p>

                  {featured.bullets ? (
                    <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)]">
                      {featured.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {featured.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setModalState({
                          project: featured,
                          mode: 'case-study',
                          slideIndex: activeShotIndex,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition hover:brightness-105"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      <span>Case study</span>
                    </button>

                    {featured.githubUrl ? (
                      <a
                        href={featured.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-panel)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-panel-hover)]"
                      >
                        <Github className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : null}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  {activeFeaturedShot ? (
                    <div className="overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#0c1110]">
                      <div className="flex items-center justify-between border-b border-white/10 bg-[#121917] px-3.5 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                          <span className="ml-2 font-mono text-[11px] text-slate-300">
                            NETSAVIOUR X // {activeFeaturedShot.label}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setModalState({
                              project: featured,
                              mode: 'gallery',
                              slideIndex: activeShotIndex,
                            })
                          }
                          aria-label="Open full-screen screenshot viewer"
                          className="inline-flex items-center gap-1 rounded border border-white/15 px-2 py-1 font-mono text-[11px] text-slate-200 transition hover:border-teal-400/50 hover:text-white"
                        >
                          <Expand className="h-3 w-3" aria-hidden="true" />
                          <span>Inspect</span>
                        </button>
                      </div>

                      <div className="relative aspect-[16/10] bg-[#0b1014]">
                        <img
                          src={activeFeaturedShot.src}
                          alt={activeFeaturedShot.alt}
                          loading="lazy"
                          width={800}
                          height={500}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>

                      {featured.screenshots && featured.screenshots.length > 1 ? (
                        <div
                          role="tablist"
                          aria-label="NetSaviour X screenshots"
                          className="flex flex-wrap gap-1.5 border-t border-white/10 bg-[#121917] p-2.5"
                        >
                          {featured.screenshots.map((shot, idx) => {
                            const selected = idx === activeShotIndex;
                            return (
                              <button
                                key={shot.label}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                onClick={() => setActiveShotIndex(idx)}
                                className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition ${
                                  selected
                                    ? 'bg-teal-400/20 font-semibold text-teal-300'
                                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                                }`}
                              >
                                {shot.label}
                              </button>
                            );
                          })}
                        </div>
                      ) : null}
                    </div>
                  ) : null}

                  {featured.disclaimer ? (
                    <p className="mt-3 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      <AlertTriangle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-warn)]"
                        aria-hidden="true"
                      />
                      <span>{featured.disclaimer}</span>
                    </p>
                  ) : null}
                </div>
              </div>

              {featured.stats ? (
                <div className="mt-8 grid gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2 lg:grid-cols-4">
                  {featured.stats.items.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4"
                    >
                      <p className="font-mono text-2xl font-bold text-[var(--accent-primary)] sm:text-3xl">
                        <CountUp target={stat.value} />
                      </p>
                      <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                  <div className="flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
                    <p className="font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                      {featured.stats.footnote}
                    </p>
                  </div>
                </div>
              ) : null}
            </motion.article>
          </Reveal>
        ) : null}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredGrid.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05} className="h-full">
              <motion.article
                whileHover={reduced ? undefined : { y: -4 }}
                transition={{ duration: 0.2 }}
                className="surface-card flex h-full flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <ProjectCardPreview project={project} />

                  <div className="mt-4">
                    <StatusBadge
                      status={project.status}
                      category={project.category}
                      reduced={reduced}
                    />
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>

                  {project.disclaimer ? (
                    <p className="mt-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3 py-2 font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                      {project.disclaimer}
                    </p>
                  ) : null}
                </div>

                <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                  <ul className="mb-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded bg-[var(--bg-panel)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {project.externalUrl ? (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] transition hover:underline"
                    >
                      <span>{project.externalLabel ?? 'Visit website'}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setModalState({
                          project,
                          mode: 'case-study',
                          slideIndex: 0,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] transition hover:underline"
                    >
                      <span>Inspect scope &amp; status</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
            Disclosure: AEGIS-X visuals represent an illustrative portfolio concept, not a finished product. ServiceWatch, PhishLens, and RecoveryReady are proposed research concepts, not completed applications.
          </p>
        </Reveal>
      </div>

      <ProjectModal
        project={modalState?.project ?? null}
        mode={modalState?.mode ?? 'case-study'}
        slideIndex={modalState?.slideIndex ?? 0}
        onSlideChange={(slideIndex) =>
          setModalState((prev) => (prev ? { ...prev, slideIndex } : null))
        }
        onClose={() => setModalState(null)}
      />
    </section>
  );
}
