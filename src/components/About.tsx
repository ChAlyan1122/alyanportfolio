import { BookOpen, Cpu, ExternalLink, GraduationCap, Shield, Users } from 'lucide-react';
import { SITE_PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const APPROACH_PILLARS = [
  {
    code: '01',
    title: 'Investigate',
    detail: 'Structured telemetry inspection and root-cause analysis.',
  },
  {
    code: '02',
    title: 'Explain',
    detail: 'Transparent ML evidence instead of black-box labels.',
  },
  {
    code: '03',
    title: 'Teach & Verify',
    detail: 'Practical computer science instruction and tested prototypes.',
  },
];

export function About() {
  const { about } = SITE_PROFILE;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="surface-card overflow-hidden rounded-2xl p-6">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                      profile.summary
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      Systems · Security · Education
                    </p>
                  </div>
                </div>
                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2.5 py-1 font-mono text-[11px] text-[var(--accent-primary)]">
                  BS IT
                </span>
              </div>

              <dl className="mt-5 space-y-3 font-mono text-xs">
                <div className="flex items-start justify-between gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 py-2.5">
                  <dt className="text-[var(--text-muted)]">Degree</dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    BZU Multan (2022–2026)
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 py-2.5">
                  <dt className="text-[var(--text-muted)]">Educator</dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    Computer Science Teacher
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 py-2.5">
                  <dt className="text-[var(--text-muted)]">Research</dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    NetSaviour X · AEGIS-X
                  </dd>
                </div>
              </dl>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <p className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Engineering & teaching ethos</span>
                </p>
                <div className="space-y-2.5">
                  {APPROACH_PILLARS.map((pillar) => (
                    <div
                      key={pillar.code}
                      className="flex items-start gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)]/70 p-3"
                    >
                      <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                        {pillar.code}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[var(--text-primary)]">
                          {pillar.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow={about.eyebrow}
              heading={about.heading}
              headingId="about-heading"
            />

            <Reveal
              delay={0.08}
              className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal delay={0.14} className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="surface-card rounded-xl p-4">
                <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>{about.facts[0].label}</span>
                </div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {about.facts[0].value}
                </p>
              </div>

              <div className="surface-card rounded-xl p-4">
                <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  <span>{about.facts[1].label}</span>
                </div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {about.facts[1].value}
                </p>
              </div>

              <div className="surface-card rounded-xl p-4">
                <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>{about.facts[2].label}</span>
                </div>
                <a
                  href={about.facts[2].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] underline decoration-[var(--accent-primary)]/60 underline-offset-4 transition hover:text-[var(--accent-primary)]"
                >
                  <span>{about.facts[2].value}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="mt-6">
              <a
                href={about.teamLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-panel)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-panel-hover)] hover:text-[var(--accent-primary)]"
              >
                <span>{about.teamLink.label}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
