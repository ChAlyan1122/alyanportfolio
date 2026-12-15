import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, FileText, X } from 'lucide-react';
import type { CertificateItem } from '../data/certificates';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  const reduced = useReducedMotionSafe();
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!certificate) return;
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                  {certificate.status} · {certificate.date}
                </p>
                <h3
                  id="certificate-modal-title"
                  className="mt-1 text-2xl font-bold text-[var(--text-primary)]"
                >
                  {certificate.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {certificate.issuer}
                </p>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {certificate.previewType === 'image' && certificate.previewSrc ? (
              <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#0c1110] p-2">
                <img
                  src={certificate.previewSrc}
                  alt={certificate.previewAlt}
                  className="mx-auto max-h-[62vh] w-auto rounded-lg object-contain"
                />
              </div>
            ) : certificate.previewType === 'pdf' && certificate.previewSrc ? (
              <div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
                <iframe
                  title={certificate.title}
                  src={certificate.previewSrc}
                  className="h-[58vh] w-full rounded-lg border border-[var(--border-subtle)] bg-white"
                />
                <a
                  href={certificate.previewSrc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent-primary)] hover:underline"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Open PDF in new tab</span>
                </a>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-panel)] px-6 py-14 text-center">
                <Award
                  className="mb-3 h-10 w-10 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <p className="text-base font-semibold text-[var(--text-primary)]">
                  Certificate preview pending
                </p>
                <p className="mt-1 max-w-md text-sm text-[var(--text-secondary)]">
                  {certificate.description}
                </p>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
              <div className="space-y-1">
                <p className="text-sm text-[var(--text-secondary)]">
                  {certificate.description}
                </p>
                {certificate.credentialId ? (
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    Credential ID: {certificate.credentialId}
                  </p>
                ) : null}
              </div>

              {certificate.verifyUrl ? (
                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition hover:brightness-105"
                >
                  <span>Verify credential</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
