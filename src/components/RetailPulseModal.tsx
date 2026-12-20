import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { PROFILE, RETAIL_PULSE } from '../data/portfolio';

const MAIN_PATH =
  'M 32 158 C 74 148, 94 139, 118 134 C 154 126, 174 119, 204 114 C 240 107, 258 98, 290 90 C 324 80, 344 72, 376 64 C 410 55, 436 46, 462 36';
const RESTOCK_PATH =
  'M 32 146 C 74 148, 94 143, 118 140 C 154 134, 174 129, 204 125 C 240 120, 258 113, 290 107 C 324 100, 344 91, 376 85 C 410 77, 436 69, 462 60';
const AREA_PATH = `${MAIN_PATH} L 462 184 L 32 184 Z`;

const API_SNIPPET = [
  { text: '# routes/analytics.py — FastAPI + Pandas pipeline', tone: 'comment' },
  { text: '@router.get("/api/v1/analytics/trends")', tone: 'accent' },
  { text: 'def get_sales_trends(db: Session = Depends(get_db)):', tone: 'plain' },
  { text: '    sales = db.query(Sale).all()', tone: 'key' },
  { text: '    df = pd.DataFrame([s.to_dict() for s in sales])', tone: 'key' },
  { text: '    monthly = (', tone: 'plain' },
  { text: '        df.groupby("month")["units"]', tone: 'accent' },
  { text: '          .sum()', tone: 'accent' },
  { text: '          .pct_change()', tone: 'accent' },
  { text: '    )', tone: 'plain' },
  { text: '    return {"summary": monthly.dropna().to_dict()}', tone: 'plain' },
];

interface RetailPulseModalProps {
  open: boolean;
  onClose: () => void;
}

export function RetailPulseModal({ open, onClose }: RetailPulseModalProps) {
  const [tab, setTab] = useState<'preview' | 'code' | 'routes'>('preview');
  const [monthIdx, setMonthIdx] = useState(5);
  const current = RETAIL_PULSE.chartData[monthIdx];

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
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-[300] flex items-center justify-center p-2.5 backdrop-blur-xl sm:p-6 md:p-10"
          style={{ backgroundColor: 'rgba(10, 10, 12, 0.78)' }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20, filter: 'blur(12px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.96, y: 16, filter: 'blur(8px)' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative max-h-[92vh] w-full max-w-[920px] overflow-y-auto overscroll-contain rounded-[18px] border sm:max-h-[88vh] sm:rounded-[24px]"
            style={{
              backgroundColor: 'var(--black)',
              borderColor: 'var(--rule-dark)',
              color: 'var(--ink-dark)',
              boxShadow: '0 40px 100px -24px rgba(0, 0, 0, 0.85)',
            }}
          >
            {/* Sticky Modal Header */}
            <div
              className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b px-5 py-4 backdrop-blur-xl sm:gap-6 sm:px-9 sm:py-5"
              style={{
                backgroundColor: 'rgba(15, 15, 17, 0.92)',
                borderColor: 'var(--rule-dark)',
              }}
            >
              <div>
                <p className="font-mono text-[11.5px]" style={{ color: 'var(--accent-dark)' }}>
                  In progress · 2026
                </p>
                <h2
                  id="rp-modal-title"
                  className="mt-1 text-[clamp(1.6rem,3vw,2.2rem)] leading-tight font-extrabold tracking-[-0.03em]"
                >
                  {RETAIL_PULSE.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close RetailPulse details"
                data-cursor="Close"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors hover:border-[#E0A3AE] hover:text-[#E0A3AE]"
                style={{
                  backgroundColor: 'var(--panel)',
                  borderColor: 'var(--rule-dark)',
                  color: 'var(--ink-dark)',
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-8 p-5 sm:space-y-10 sm:p-9">
              <div>
                <p
                  className="font-editorial-italic text-[clamp(1.25rem,2.2vw,1.65rem)] leading-[1.3]"
                  style={{ color: '#E4E4EA' }}
                >
                  {RETAIL_PULSE.subtitle}
                </p>
                <p className="mt-4 max-w-[680px] text-[15.5px] leading-[1.72]" style={{ color: 'var(--muted-dark)' }}>
                  {RETAIL_PULSE.summary}
                </p>
              </div>

              {/* Interactive Tabs Frame */}
              <div
                className="overflow-hidden rounded-[18px] border"
                style={{ backgroundColor: 'var(--panel)', borderColor: 'var(--rule-dark)' }}
              >
                <div
                  className="flex items-center justify-between gap-3 overflow-x-auto border-b px-3 pt-3 sm:px-4"
                  style={{ borderColor: 'var(--rule-dark)' }}
                >
                  <div className="flex shrink-0 flex-nowrap items-center gap-1" role="tablist" aria-label="RetailPulse views">
                    {[
                      { key: 'preview' as const, label: 'Trends preview' },
                      { key: 'code' as const, label: 'analytics.py' },
                      { key: 'routes' as const, label: 'REST routes' },
                    ].map((item) => {
                      const active = tab === item.key;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setTab(item.key)}
                          className="shrink-0 rounded-t-[8px] px-3 py-2 font-mono text-[11.5px] whitespace-nowrap transition-colors sm:px-3.5 sm:text-[12px]"
                          style={{
                            backgroundColor: active ? 'var(--black)' : 'transparent',
                            color: active ? 'var(--ink-dark)' : 'var(--muted-dark)',
                            borderTop: active ? '1px solid var(--accent-dark)' : '1px solid transparent',
                          }}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                  <span className="hidden pb-2 pr-1 font-mono text-[11px] sm:inline" style={{ color: '#7A7A85' }}>
                    Illustrative sample data
                  </span>
                </div>

                <div className="p-5 sm:p-7" style={{ backgroundColor: 'var(--black)' }}>
                  {tab === 'preview' && (
                    <>
                      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.06em]" style={{ color: 'var(--muted-dark)' }}>
                            Illustrative volume · {current.month}
                          </p>
                          <p className="mt-1 text-[34px] leading-none font-bold tracking-[-0.03em] tabular-nums">
                            {current.sales}{' '}
                            <span className="text-[15px] font-medium" style={{ color: 'var(--muted-dark)' }}>
                              units
                            </span>
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-[13px] font-medium" style={{ color: 'var(--accent-dark)' }}>
                            {current.change}
                          </p>
                          <p className="mt-0.5 text-[12.5px]" style={{ color: 'var(--muted-dark)' }}>
                            Restocked: {current.restock}
                          </p>
                        </div>
                      </div>

                      <svg viewBox="0 0 494 192" className="w-full" role="img" aria-label="Illustrative sales trend chart">
                        <defs>
                          <linearGradient id="rpModalFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#E0A3AE" stopOpacity="0.24" />
                            <stop offset="100%" stopColor="#E0A3AE" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {[36, 86, 136, 184].map((y) => (
                          <line key={y} x1="18" y1={y} x2="476" y2={y} stroke="#26262B" strokeWidth="1" />
                        ))}
                        <path d={AREA_PATH} fill="url(#rpModalFill)" />
                        <path d={RESTOCK_PATH} fill="none" stroke="#7A7A85" strokeWidth="1.6" strokeDasharray="4 6" />
                        <path d={MAIN_PATH} fill="none" stroke="#E0A3AE" strokeWidth="2.4" strokeLinecap="round" />
                        {RETAIL_PULSE.chartData.map((pt, i) => {
                          const active = i === monthIdx;
                          return (
                            <circle
                              key={pt.month}
                              cx={pt.x}
                              cy={pt.y}
                              r={active ? 5.5 : 3.5}
                              fill={active ? '#E0A3AE' : '#0F0F11'}
                              stroke="#E0A3AE"
                              strokeWidth="2"
                              onMouseEnter={() => setMonthIdx(i)}
                              onClick={() => setMonthIdx(i)}
                            />
                          );
                        })}
                      </svg>

                      <div className="mt-5 flex items-center justify-between gap-1 sm:gap-2">
                        {RETAIL_PULSE.chartData.map((pt, i) => {
                          const active = i === monthIdx;
                          return (
                            <button
                              key={pt.month}
                              type="button"
                              onClick={() => setMonthIdx(i)}
                              className="flex-1 rounded-[8px] py-1.5 font-mono text-[10.5px] transition-colors sm:text-[11.5px]"
                              style={{
                                backgroundColor: active ? 'var(--panel)' : 'transparent',
                                color: active ? 'var(--accent-dark)' : 'var(--muted-dark)',
                              }}
                            >
                              {pt.month}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {tab === 'code' && (
                    <div className="overflow-x-auto font-mono text-[12.5px] leading-[1.9]">
                      {API_SNIPPET.map((line, i) => (
                        <div key={i} className="flex gap-5 whitespace-pre">
                          <span className="w-4 shrink-0 text-right select-none" style={{ color: '#52525B' }}>
                            {i + 1}
                          </span>
                          <span
                            style={{
                              color:
                                line.tone === 'comment'
                                  ? '#7A7A85'
                                  : line.tone === 'accent'
                                    ? 'var(--accent-dark)'
                                    : line.tone === 'key'
                                      ? '#D8D8DF'
                                      : 'var(--ink-dark)',
                            }}
                          >
                            {line.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {tab === 'routes' && (
                    <div className="divide-y" style={{ borderColor: 'var(--rule-dark)' }}>
                      {RETAIL_PULSE.endpoints.map((ep) => (
                        <div
                          key={ep.path}
                          className="flex flex-col gap-1 py-3.5 first:pt-1 last:pb-1 sm:flex-row sm:items-baseline sm:gap-5"
                          style={{ borderColor: 'var(--rule-dark)' }}
                        >
                          <span
                            className="w-12 shrink-0 font-mono text-[11.5px] font-medium"
                            style={{ color: ep.method === 'POST' ? 'var(--accent-dark)' : '#A3A3AD' }}
                          >
                            {ep.method}
                          </span>
                          <code className="min-w-0 break-all font-mono text-[12px] sm:shrink-0 sm:break-normal sm:text-[12.5px]">{ep.path}</code>
                          <span className="text-[13px] sm:ml-auto sm:text-right" style={{ color: 'var(--muted-dark)' }}>
                            {ep.desc}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Highlights & Tech Stack */}
              <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
                <div className="md:col-span-7">
                  <h3 className="text-[18px] font-bold tracking-[-0.02em]">What I&rsquo;m building</h3>
                  <ul className="mt-4 space-y-3 text-[14.5px] leading-[1.6]" style={{ color: '#D8D8DF' }}>
                    {RETAIL_PULSE.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent-dark)' }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5">
                  <h3 className="text-[18px] font-bold tracking-[-0.02em]">Technologies</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {RETAIL_PULSE.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border px-3.5 py-1.5 font-mono text-[12px]"
                        style={{
                          backgroundColor: 'var(--panel)',
                          borderColor: 'var(--rule-dark)',
                          color: 'var(--ink-dark)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div
                className="flex flex-col items-stretch justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
                style={{ borderColor: 'var(--rule-dark)' }}
              >
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="GitHub"
                  className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold transition-colors hover:!bg-[#E0A3AE] hover:!text-[#0F0F11] sm:py-2.5"
                  style={{ backgroundColor: 'var(--ink-dark)', color: 'var(--black)' }}
                >
                  Follow on GitHub
                  <ArrowUpRight size={14} />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  data-cursor="Close"
                  className="font-mono text-[12px] transition-colors hover:text-[#E0A3AE]"
                  style={{ color: 'var(--muted-dark)' }}
                >
                  Close popup (Esc)
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
