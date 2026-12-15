import { BrainCircuit, Code2, Network, ShieldCheck } from 'lucide-react';
import { SITE_PROFILE, type ExpertiseItem } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const ICON_MAP: Record<ExpertiseItem['iconName'], typeof Network> = {
  network: Network,
  shield: ShieldCheck,
  brain: BrainCircuit,
  code: Code2,
};

export function Expertise() {
  const { expertise } = SITE_PROFILE;

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-panel)]/40 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={expertise.eyebrow}
          heading={expertise.heading}
          subtitle={expertise.subtitle}
          headingId="expertise-heading"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.items.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <Reveal key={item.id} delay={idx * 0.06} className="h-full">
                <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-6 hover:-translate-y-1">
                  <div>
                    <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded bg-[var(--bg-panel)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
