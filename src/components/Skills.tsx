import { useState } from 'react';
import {
  Atom,
  Braces,
  Brain,
  Coffee,
  Database,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Layout,
  Network,
  Rocket,
  ShieldAlert,
  Table2,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  SKILLS,
  SKILL_GROUPS,
  type SkillGroup,
  type SkillItem,
} from '../data/skills';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const SKILL_ICON_MAP: Record<SkillItem['icon'], typeof Terminal> = {
  terminal: Terminal,
  brain: Brain,
  coffee: Coffee,
  braces: Braces,
  zap: Zap,
  atom: Atom,
  layout: Layout,
  rocket: Rocket,
  network: Network,
  'shield-alert': ShieldAlert,
  'key-round': KeyRound,
  layers: Layers,
  database: Database,
  table: Table2,
  'git-branch': GitBranch,
  globe: Globe,
};

export function Skills() {
  const [selectedGroup, setSelectedGroup] = useState<'All' | SkillGroup>('All');

  const visibleSkills =
    selectedGroup === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.group === selectedGroup);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Technologies"
            heading="Tech stack & tooling."
            subtitle="Languages, frameworks, networking concepts, and tooling used across coursework and prototypes."
            headingId="skills-heading"
          />

          <div
            role="group"
            aria-label="Filter skills by category"
            className="mb-10 flex flex-wrap gap-2"
          >
            {(['All', ...SKILL_GROUPS] as const).map((group) => {
              const active = selectedGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSelectedGroup(group)}
                  aria-pressed={active}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                    active
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] font-semibold text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-4">
          {visibleSkills.map((skill, idx) => {
            const Icon = SKILL_ICON_MAP[skill.icon];
            return (
              <Reveal key={skill.name} delay={(idx % 8) * 0.03}>
                <div className="surface-card group flex items-center gap-3.5 rounded-xl p-4 hover:-translate-y-0.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--accent-primary)] transition group-hover:border-[var(--border-strong)] group-hover:bg-[var(--accent-soft)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                      {skill.name}
                    </p>
                    <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                      {skill.group}
                    </p>
                  </div>
                  <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
                    {skill.code}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
