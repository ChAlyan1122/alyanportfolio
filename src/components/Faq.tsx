import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const reduced = useReducedMotionSafe();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-panel)]/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Questions"
          heading="Frequently asked questions."
          subtitle="Clear answers about my technical focus, NetSaviour X, project status, and code availability."
          headingId="faq-heading"
        />

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <Reveal key={item.id} delay={idx * 0.04}>
                <div className="surface-card overflow-hidden rounded-xl">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-panel)]/60 sm:px-6"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        initial={reduced ? false : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduced ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="border-t border-[var(--border-subtle)] px-5 py-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:px-6"
                      >
                        {item.answer}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
