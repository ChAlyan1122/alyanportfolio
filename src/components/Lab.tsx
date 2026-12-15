import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Play,
  RotateCcw,
  Server,
} from 'lucide-react';
import { LAB_SCENARIOS, type LabScenario } from '../data/projects';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Lab() {
  const reduced = useReducedMotionSafe();
  const [selectedId, setSelectedId] = useState<LabScenario['id']>('exam-load');
  const [executedId, setExecutedId] = useState<LabScenario['id']>('exam-load');
  const [runCounter, setRunCounter] = useState<number>(1);

  const selectedScenario =
    LAB_SCENARIOS.find((s) => s.id === selectedId) ?? LAB_SCENARIOS[0];
  const executedScenario =
    LAB_SCENARIOS.find((s) => s.id === executedId) ?? LAB_SCENARIOS[0];
  const isStaged = selectedId !== executedId;

  const handleRun = () => {
    setExecutedId(selectedId);
    setRunCounter((c) => c + 1);
  };

  const severityStyles =
    executedScenario.severity === 'fault'
      ? 'border-rose-500/40 bg-rose-500/10'
      : executedScenario.severity === 'warn'
        ? 'border-amber-500/40 bg-amber-500/10'
        : 'border-emerald-500/35 bg-emerald-500/10';

  const SeverityIcon =
    executedScenario.severity === 'fault'
      ? AlertOctagon
      : executedScenario.severity === 'warn'
        ? AlertTriangle
        : CheckCircle2;

  const severityIconColor =
    executedScenario.severity === 'fault'
      ? 'text-[var(--status-fault)]'
      : executedScenario.severity === 'warn'
        ? 'text-[var(--status-warn)]'
        : 'text-[var(--status-ok)]';

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Interactive demonstration"
          heading="Think like a network investigator."
          subtitle="Compare traffic volume, institutional event context, and service reachability across three simplified browser scenarios inspired by NetSaviour X."
          headingId="lab-heading"
        />

        <Reveal>
          <div className="surface-card overflow-hidden rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                  <Cpu className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    Network investigation simulator
                  </h3>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    Select a scenario and run local rule evaluation
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold tracking-wider text-[var(--accent-primary)]">
                SIMULATED
              </span>
            </div>

            <div className="mt-6 grid gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  1. Choose scenario
                </p>

                <div
                  role="radiogroup"
                  aria-label="Simulated network scenarios"
                  className="space-y-2.5"
                >
                  {LAB_SCENARIOS.map((scenario) => {
                    const isSelected = scenario.id === selectedId;
                    return (
                      <button
                        key={scenario.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedId(scenario.id)}
                        className={`w-full rounded-xl border p-4 text-left transition ${
                          isSelected
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[var(--text-primary)]">
                            {scenario.label}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                            {isSelected ? 'Selected' : 'Select'}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {scenario.shortNote}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleRun}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[var(--accent-ink)] shadow-md transition hover:brightness-105"
                >
                  {isStaged ? (
                    <>
                      <Play className="h-4 w-4" aria-hidden="true" />
                      <span>Run scenario</span>
                    </>
                  ) : (
                    <>
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Run again</span>
                    </>
                  )}
                </button>

                {isStaged ? (
                  <p className="font-mono text-xs text-[var(--accent-primary)]">
                    Staged: {selectedScenario.label}. Click &ldquo;Run scenario&rdquo; to update telemetry.
                  </p>
                ) : null}
              </div>

              <div className="space-y-5 lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  2. Observed evidence &amp; assessment
                </p>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${executedScenario.id}-${runCounter}`}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    className="space-y-5"
                  >
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                          Traffic
                        </p>
                        <p className="mt-1.5 flex items-center gap-2 text-base font-bold text-[var(--text-primary)]">
                          <Activity
                            className="h-4 w-4 text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          <span>{executedScenario.traffic}</span>
                        </p>
                      </div>

                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                          Event context
                        </p>
                        <p className="mt-1.5 text-base font-bold text-[var(--text-primary)]">
                          {executedScenario.eventContext}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                          Reachability
                        </p>
                        <p
                          className={`mt-1.5 text-base font-bold ${
                            executedScenario.linkDown
                              ? 'text-[var(--status-fault)]'
                              : 'text-[var(--text-primary)]'
                          }`}
                        >
                          {executedScenario.reachability}
                        </p>
                      </div>
                    </div>

                    <div
                      aria-label="Simulated campus path topology"
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4"
                    >
                      <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        Simulated topology path
                      </p>
                      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
                        <div className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-emerald-500/35 bg-[var(--bg-elevated)] px-3 py-2.5 text-xs font-semibold text-[var(--text-primary)]">
                          <Server
                            className="h-3.5 w-3.5 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>Gateway</span>
                        </div>

                        <div
                          aria-hidden="true"
                          className="mx-auto h-4 w-[2px] bg-emerald-400/60 sm:h-[2px] sm:w-8"
                        />

                        <div className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-emerald-500/35 bg-[var(--bg-elevated)] px-3 py-2.5 text-xs font-semibold text-[var(--text-primary)]">
                          <Server
                            className="h-3.5 w-3.5 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>Core switch</span>
                        </div>

                        <div
                          aria-hidden="true"
                          className={`mx-auto h-4 w-[2px] sm:h-[2px] sm:w-8 ${
                            executedScenario.linkDown
                              ? 'bg-rose-500'
                              : 'bg-emerald-400/60'
                          }`}
                        />

                        <div
                          className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-semibold text-[var(--text-primary)] ${
                            executedScenario.linkDown
                              ? 'border-rose-500/50 bg-rose-500/10'
                              : 'border-emerald-500/35 bg-[var(--bg-elevated)]'
                          }`}
                        >
                          <Server
                            className={`h-3.5 w-3.5 ${
                              executedScenario.linkDown
                                ? 'text-rose-400'
                                : 'text-emerald-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span>Campus service</span>
                        </div>
                      </div>
                    </div>

                    <div
                      aria-live="polite"
                      className={`rounded-xl border p-5 ${severityStyles}`}
                    >
                      <div className="flex items-start gap-3">
                        <SeverityIcon
                          className={`mt-0.5 h-5 w-5 shrink-0 ${severityIconColor}`}
                          aria-hidden="true"
                        />
                        <div>
                          <h4 className="text-base font-bold text-[var(--text-primary)]">
                            {executedScenario.verdictTitle}
                          </h4>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {executedScenario.verdictSummary}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <p className="font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                  Illustrative JavaScript rules only. No live network traffic, trained model or physical device access.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
