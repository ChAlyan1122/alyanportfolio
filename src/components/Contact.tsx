import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Mail,
  Send,
  Twitter,
} from 'lucide-react';
import { SITE_PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  const { contact, portfolioUrl } = SITE_PROFILE;
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<{
    type: 'info' | 'success' | 'error';
    text: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleCopy = async () => {
    const urlToCopy =
      typeof window !== 'undefined' ? window.location.href : portfolioUrl;
    try {
      await navigator.clipboard.writeText(urlToCopy);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = urlToCopy;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setFormNotice({
        type: 'error',
        text: 'Please fill in your name, email address, and message.',
      });
      return;
    }

    if (
      contact.formConfig.provider === 'placeholder' ||
      contact.formConfig.endpointOrKey === 'TODO_FORM_KEY'
    ) {
      setFormNotice({
        type: 'info',
        text: 'Form is in static placeholder mode (TODO: configure Web3Forms or Formspree key in src/data/profile.ts). Please use GitHub or X links to reach out directly.',
      });
      return;
    }

    setSubmitting(true);
    setFormNotice(null);

    try {
      if (contact.formConfig.provider === 'web3forms') {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: contact.formConfig.endpointOrKey,
            name,
            email: senderEmail,
            message,
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
      } else {
        const res = await fetch(contact.formConfig.endpointOrKey, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ name, email: senderEmail, message }),
        });
        if (!res.ok) throw new Error('Submission failed');
      }

      setName('');
      setSenderEmail('');
      setMessage('');
      setFormNotice({
        type: 'success',
        text: 'Message sent successfully. Thank you for reaching out!',
      });
    } catch {
      setFormNotice({
        type: 'error',
        text: 'Unable to send message right now. Please connect via GitHub or X.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow={contact.eyebrow}
              heading={contact.heading}
              subtitle={contact.text}
              headingId="contact-heading"
            />

            <Reveal delay={0.08} className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-panel)] hover:text-[var(--accent-primary)]"
                >
                  <Github className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                </a>

                <a
                  href={contact.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-panel)] hover:text-[var(--accent-primary)]"
                >
                  <Twitter className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>X</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                      <span>Portfolio link copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span>Copy portfolio link</span>
                    </>
                  )}
                </button>
              </div>

              <div aria-live="polite" className="min-h-[1.25rem] font-mono text-xs text-[var(--accent-primary)]">
                {copied ? 'Portfolio link copied to clipboard.' : ''}
              </div>

              <div className="surface-card flex items-center justify-between gap-4 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--accent-primary)]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Email
                    </p>
                    {contact.email ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <p className="font-mono text-xs text-[var(--text-secondary)]">
                        {contact.emailTodoNote}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card space-y-4 rounded-2xl p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Send a message
                </h3>
                <span className="rounded bg-[var(--bg-panel)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                  {contact.formConfig.provider === 'placeholder'
                    ? 'Form key: TODO'
                    : contact.formConfig.provider}
                </span>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs font-medium text-[var(--text-secondary)]"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter or collaborator name"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs font-medium text-[var(--text-secondary)]"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@organization.com"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-medium text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your project, research topic, or inquiry..."
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[var(--accent-ink)] transition hover:brightness-105 disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? 'Sending...' : 'Send message'}</span>
              </button>

              {formNotice ? (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                    formNotice.type === 'error'
                      ? 'border-rose-500/40 bg-rose-500/10 text-[var(--status-fault)]'
                      : formNotice.type === 'success'
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-[var(--status-ok)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-panel)] text-[var(--text-secondary)]'
                  }`}
                >
                  {formNotice.text}
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
