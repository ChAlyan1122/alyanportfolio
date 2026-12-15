import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const PRIMARY_CMD = '$ init muhammad-alyan.portfolio --profile=sec-ai';
const STATUS_LINES = [
  '> modules: [network-sim, xai-evidence, recovery]... OK',
  '> session ready :: loading interface',
];

interface IntroLoaderProps {
  onComplete?: () => void;
}

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const reduced = useReducedMotionSafe();
  const [visible, setVisible] = useState<boolean>(() => !reduced);
  const [typedChars, setTypedChars] = useState<number>(0);
  const [statusCount, setStatusCount] = useState<number>(0);

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const start = performance.now();
    const typeDuration = 460;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / typeDuration, 1);
      setTypedChars(Math.floor(progress * PRIMARY_CMD.length));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const t1 = window.setTimeout(() => setStatusCount(1), 500);
    const t2 = window.setTimeout(() => setStatusCount(2), 730);
    const tEnd = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1020);

    const dismiss = () => {
      setVisible(false);
      onComplete?.();
    };
    window.addEventListener('keydown', dismiss, { once: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(tEnd);
      window.removeEventListener('keydown', dismiss);
    };
  }, [onComplete, reduced]);

  if (reduced) return null;

  const dismissNow = () => {
    setVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.aside
          aria-label="Portfolio boot animation"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1210]/96 px-4"
        >
          <button
            type="button"
            aria-label="Skip intro loader"
            onClick={dismissNow}
            className="absolute inset-0 h-full w-full cursor-pointer border-0 bg-transparent"
          />
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 w-full max-w-lg rounded-xl border border-teal-400/30 bg-[#121916] p-5 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 font-mono text-xs text-teal-300">
                <Terminal className="h-4 w-4" aria-hidden="true" />
                <span>ma@systems:~</span>
              </div>
              <button
                type="button"
                onClick={dismissNow}
                className="rounded border border-white/20 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition hover:border-teal-400/60 hover:text-white"
              >
                Skip [Esc]
              </button>
            </div>

            <div className="min-h-[4.75rem] space-y-2 font-mono text-xs leading-relaxed sm:text-sm">
              <p className="text-slate-100">
                <span>{PRIMARY_CMD.slice(0, typedChars)}</span>
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse bg-teal-300 align-middle"
                />
              </p>

              {STATUS_LINES.slice(0, statusCount).map((line, i) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.14 }}
                  className={
                    i === STATUS_LINES.length - 1
                      ? 'text-emerald-300'
                      : 'text-teal-200/90'
                  }
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <p className="mt-4 font-mono text-[11px] text-slate-400">
              Click anywhere or press any key to skip
            </p>
          </motion.div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
