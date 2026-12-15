import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Mail,
  MapPin,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { SITE_PROFILE } from '../data/profile';
import type { Theme } from '../hooks/useTheme';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import { NetworkMesh } from './NetworkMesh';

interface HeroProps {
  theme: Theme;
  introDone?: boolean;
}

export function Hero({ theme, introDone }: HeroProps) {
  const { hero } = SITE_PROFILE;
  const reduced = useReducedMotionSafe();
  const [roleIdx, setRoleIdx] = useState(0);
  const [typedLength, setTypedLength] = useState<number>(() =>
    reduced ? hero.typedRoles[0].length : 0
  );
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) {
      setRoleIdx(0);
      setTypedLength(hero.typedRoles[0].length);
      return;
    }
    if (!introDone) return;

    const currentRole = hero.typedRoles[roleIdx];
    let delay = deleting ? 26 : 48;

    if (!deleting && typedLength === currentRole.length) {
      delay = 1750;
    } else if (deleting && typedLength === 0) {
      delay = 240;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && typedLength < currentRole.length) {
        setTypedLength((v) => v + 1);
      } else if (!deleting && typedLength === currentRole.length) {
        setDeleting(true);
      } else if (deleting && typedLength > 0) {
        setTypedLength((v) => v - 1);
      } else {
        setDeleting(false);
        setRoleIdx((prev) => (prev + 1) % hero.typedRoles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, hero.typedRoles, introDone, reduced, roleIdx, typedLength]);

  const displayedRole = reduced
    ? hero.typedRoles[0]
    : hero.typedRoles[roleIdx].slice(0, typedLength);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-cyber-grid"
    >
      <NetworkMesh theme={theme} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={reduced ? false : { opacity: 0.01, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3.5 py-1.5 font-mono text-xs font-medium tracking-wider text-[var(--accent-primary)]"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{hero.eyebrow}</span>
            </motion.div>

            {/* Keep H1 immediately paintable for fast LCP while animating transform smoothly */}
            <motion.h1
              id="hero-heading"
              initial={reduced ? false : { opacity: 0.99, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-bold leading-[1.06] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
            >
              {hero.titleLead}{' '}
              <span className="bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] bg-clip-text text-transparent">
                {hero.titleAccent}
              </span>
            </motion.h1>

            <div className="mt-5 flex min-h-[2rem] items-center gap-2 font-mono text-sm text-[var(--accent-primary)] sm:text-base">
              <Terminal className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="sr-only">{hero.typedRoles[0]}</span>
                <span aria-hidden="true">{displayedRole}</span>
                {!reduced ? (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[var(--accent-primary)] align-middle"
                  />
                ) : null}
              </span>
            </div>

            <motion.p
              initial={reduced ? false : { opacity: 0.01, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0.01, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[var(--accent-ink)] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--bg-panel)]"
              >
                <Mail className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{hero.secondaryCta.label}</span>
              </a>

              <a
                href={hero.cvCta.href}
                download="Muhammad-Alyan-CV.pdf"
                title="Placeholder CV PDF (replace public/cv.pdf with final resume)"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-4 py-3 font-mono text-xs font-medium text-[var(--text-primary)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
              >
                <Download className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{hero.cvCta.label}</span>
              </a>
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0.01, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border-subtle)] pt-6"
            >
              <ul className="flex flex-wrap items-center gap-2" aria-label="Core focus areas">
                {hero.chips.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {chip}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{hero.locationLine}</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0.99, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="surface-card relative mx-auto max-w-md overflow-hidden rounded-2xl p-3">
              <div className="mb-2.5 flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3 py-2 font-mono text-[11px] text-[var(--text-secondary)]">
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]"
                  />
                  <span>identity // bs-it 2022–2026</span>
                </span>
                <span className="text-[var(--accent-primary)]">PAKISTAN</span>
              </div>

              <div className="relative aspect-[4/4.6] overflow-hidden rounded-xl bg-[#18212b]">
                <img
                  src={hero.portraitPath}
                  alt={hero.portraitAlt}
                  width={640}
                  height={736}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d1210]/95 via-[#0d1210]/55 to-transparent p-4 pt-12">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-300">
                    {SITE_PROFILE.name}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    {hero.locationLine}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
