import { ArrowUp } from 'lucide-react';
import { SITE_PROFILE } from '../data/profile';

export function Footer() {
  const { footer } = SITE_PROFILE;

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p className="font-mono text-xs text-[var(--text-secondary)]">
          {footer.copyright} · {footer.role} · {footer.location}
        </p>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
