import { BookOpen, Briefcase, ExternalLink, FlaskConical, Github, Users } from 'lucide-react';
import { SITE_PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

function getCategoryIcon(category: string) {
  switch (category) {
    case 'Education':
      return BookOpen;
    case 'Experience':
      return Briefcase;
    case 'Academic development':
      return FlaskConical;
    default:
      return Users;
  }
}

export function Experience() {
  const { experience, contact } = SITE_PROFILE;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-panel)]/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={experience.eyebrow}
            heading={experience.heading}
            subtitle={experience.subtitle}
            headingId="experience-heading"
          />

          <Reveal className="mb-10">
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-panel)] hover:text-[var(--accent-primary)]"
            >
              <Github className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>Explore my GitHub</span>
            </a>
          </Reveal>
        </div>

        <ol className="relative space-y-5 before:absolute before:bottom-6 before:left-5 before:top-6 before:hidden before:w-[1px] before:bg-[var(--border-strong)] sm:before:block">
          {experience.items.map((item, idx) => {
            const Icon = getCategoryIcon(item.category);
            return (
              <li key={item.id} className="relative sm:pl-14">
                <Reveal delay={idx * 0.06}>
                  <div
                    aria-hidden="true"
                    className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--accent-primary)] sm:absolute sm:left-0 sm:top-5 sm:flex"
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  <article className="surface-card rounded-2xl p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                        {item.category}
                      </span>
                      <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2.5 py-0.5 font-mono text-xs text-[var(--text-muted)]">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                      {item.organization}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>

                    {item.link ? (
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                      >
                        <span>{item.link.label}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
