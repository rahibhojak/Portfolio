import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { PROFILE, RETAIL_PULSE } from '../data/portfolio';

interface RetailPulseModalProps {
  open: boolean;
  onClose: () => void;
}

export function RetailPulseModal({ open, onClose }: RetailPulseModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rp-modal-title"
          data-band="black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[300] flex items-center justify-center p-3 sm:p-6"
          style={{ backgroundColor: 'rgba(10, 10, 12, 0.82)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative max-h-[90vh] w-full max-w-[680px] overflow-y-auto overscroll-contain border"
            style={{
              backgroundColor: '#121215',
              borderColor: 'var(--rule-dark)',
              color: 'var(--ink-dark)',
            }}
          >
            {/* Header */}
            <div
              className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b px-6 py-5 sm:px-8"
              style={{
                backgroundColor: '#121215',
                borderColor: 'var(--rule-dark)',
              }}
            >
              <div>
                <p className="font-mono text-[11px]" style={{ color: 'var(--accent-dark)' }}>
                  {RETAIL_PULSE.ref} · {RETAIL_PULSE.status}
                </p>
                <h2
                  id="rp-modal-title"
                  className="mt-1.5 text-[clamp(1.6rem,3vw,2.15rem)] leading-[1.08] font-extrabold tracking-[-0.03em]"
                >
                  {RETAIL_PULSE.title}
                </h2>
                <p
                  className="font-editorial-italic mt-1 text-[16px] leading-[1.35]"
                  style={{ color: '#C8C8D2' }}
                >
                  {RETAIL_PULSE.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close RetailPulse details"
                data-cursor="Close"
                className="grid h-9 w-9 shrink-0 place-items-center border transition-colors hover:border-[#E0A3AE] hover:text-[#E0A3AE]"
                style={{
                  backgroundColor: '#0F0F11',
                  borderColor: 'var(--rule-dark)',
                  color: 'var(--ink-dark)',
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Body — plain, clear, honest */}
            <div className="divide-y divide-[#2C2C33]">
              {/* What it does */}
              <section className="px-6 py-6 sm:px-8 sm:py-7">
                <h3
                  className="font-mono text-[11px] tracking-[0.12em] uppercase"
                  style={{ color: 'var(--accent-dark)' }}
                >
                  What it does
                </h3>
                <p
                  className="mt-3 text-[15px] leading-[1.72]"
                  style={{ color: '#DFDFE5' }}
                >
                  {RETAIL_PULSE.whatItDoes}
                </p>
              </section>

              {/* How it works */}
              <section className="px-6 py-6 sm:px-8 sm:py-7">
                <h3
                  className="font-mono text-[11px] tracking-[0.12em] uppercase"
                  style={{ color: 'var(--accent-dark)' }}
                >
                  How it works
                </h3>
                <ol className="mt-4 space-y-3.5">
                  {RETAIL_PULSE.howItWorks.map((step, i) => (
                    <li key={i} className="grid grid-cols-[28px_1fr] items-baseline gap-2">
                      <span
                        className="font-mono text-[11px]"
                        style={{ color: '#7D7D87' }}
                      >
                        0{i + 1}
                      </span>
                      <p className="text-[14.5px] leading-[1.68]" style={{ color: '#D4D4DC' }}>
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Stack */}
              <section className="px-6 py-5 sm:px-8 sm:py-6">
                <h3
                  className="font-mono text-[11px] tracking-[0.12em] uppercase"
                  style={{ color: '#7D7D87' }}
                >
                  Built with
                </h3>
                <p
                  className="mt-2.5 font-mono text-[12.5px] leading-[1.8]"
                  style={{ color: 'var(--ink-dark)' }}
                >
                  {RETAIL_PULSE.stack.join(' · ')}
                </p>
              </section>
            </div>

            {/* Footer */}
            <div
              className="flex flex-col items-stretch justify-between gap-3 border-t px-6 py-4 sm:flex-row sm:items-center sm:px-8"
              style={{
                backgroundColor: '#0F0F11',
                borderColor: 'var(--rule-dark)',
              }}
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="GitHub"
                className="inline-flex items-center justify-center gap-2 border px-4 py-2.5 font-mono text-[12px] font-medium transition-colors hover:!border-[#E0A3AE] hover:!bg-[#E0A3AE] hover:!text-[#0F0F11]"
                style={{
                  backgroundColor: 'var(--ink-dark)',
                  borderColor: 'var(--ink-dark)',
                  color: 'var(--black)',
                }}
              >
                GitHub profile
                <ArrowUpRight size={13} />
              </a>

              <button
                type="button"
                onClick={onClose}
                data-cursor="Close"
                className="py-1.5 font-mono text-[12px] transition-colors hover:text-[#E0A3AE]"
                style={{ color: 'var(--muted-dark)' }}
              >
                Close (Esc)
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}