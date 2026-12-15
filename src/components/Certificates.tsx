import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Clock, ExternalLink, Eye, FileText } from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/certificates';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import { CertificateModal } from './CertificateModal';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Certificates() {
  const reduced = useReducedMotionSafe();
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credentials"
          heading="Certificates & training."
          subtitle="Verified vocational credentials and ongoing certification coursework. Entries are managed directly in src/data/certificates.ts."
          headingId="certificates-heading"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {CERTIFICATES.map((cert, idx) => {
            const isInProgress = cert.status === 'In progress';
            const badgeClass = isInProgress
              ? 'badge-research'
              : 'badge-implemented';

            return (
              <Reveal key={cert.id} delay={idx * 0.06} className="h-full">
                <motion.article
                  whileHover={reduced ? undefined : { y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="surface-card flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                      {cert.previewType === 'image' && cert.previewSrc ? (
                        <img
                          src={cert.previewSrc}
                          alt={cert.previewAlt}
                          loading="lazy"
                          width={720}
                          height={450}
                          className="h-full w-full object-cover object-center"
                        />
                      ) : cert.previewType === 'pdf' && cert.previewSrc ? (
                        <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                          <FileText
                            className="mb-2 h-10 w-10 text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          <p className="font-mono text-xs text-[var(--text-primary)]">
                            PDF Certificate Document
                          </p>
                          <p className="mt-1 text-xs text-[var(--text-muted)]">
                            Click View to inspect PDF
                          </p>
                        </div>
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                          <Clock
                            className="mb-2.5 h-9 w-9 text-[var(--status-warn)]"
                            aria-hidden="true"
                          />
                          <p className="font-mono text-xs uppercase tracking-wider text-[var(--status-warn)]">
                            In progress · Preview TODO
                          </p>
                          <p className="mt-1.5 max-w-xs text-xs text-[var(--text-secondary)]">
                            Certificate artifact will appear here once issued.
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${badgeClass}`}
                      >
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{cert.status}</span>
                      </span>

                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                      {cert.issuer}
                    </p>
                    {cert.credentialId ? (
                      <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                        ID: {cert.credentialId}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] transition hover:brightness-105"
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      <span>View</span>
                    </button>

                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-panel)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-panel-hover)] hover:text-[var(--accent-primary)]"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
