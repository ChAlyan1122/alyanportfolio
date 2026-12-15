import { Reveal } from './Reveal';

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  subtitle?: string;
  headingId?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  subtitle,
  headingId,
}: SectionHeaderProps) {
  return (
    <Reveal className="mb-10 max-w-3xl">
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
        <span
          aria-hidden="true"
          className="inline-block h-[1px] w-7 bg-[var(--accent-primary)]"
        />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={headingId}
        className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
      >
        {heading}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
