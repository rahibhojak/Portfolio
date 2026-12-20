import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import Lenis from 'lenis';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PROFILE, RETAIL_PULSE } from './data/portfolio';
import { BlurReveal } from './components/BlurReveal';
import { CustomCursor } from './components/CustomCursor';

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

export function RetailPulsePage() {
  const [tab, setTab] = useState<'preview' | 'code' | 'routes'>('preview');
  const [monthIdx, setMonthIdx] = useState(5);
  const current = RETAIL_PULSE.chartData[monthIdx];

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-band="black"
        className="min-h-screen"
        style={{ backgroundColor: 'var(--black)', color: 'var(--ink-dark)' }}
      >
        <div className="subtle-grain" aria-hidden="true" />
        <CustomCursor alwaysDark />

        {/* Floating Minimal Back Dock */}
        <header className="fixed top-5 left-1/2 z-50 -translate-x-1/2">
          <div
            className="flex items-center gap-2 rounded-full border px-2 py-1.5 backdrop-blur-2xl"
            style={{
              backgroundColor: 'rgba(20, 20, 23, 0.82)',
              borderColor: 'rgba(255, 255, 255, 0.14)',
              boxShadow: 'var(--shadow-dock-dark)',
            }}
          >
            <a
              href="./"
              data-cursor="Back"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors hover:bg-white/10"
              style={{ color: 'var(--ink-dark)' }}
            >
              <ArrowLeft size={14} />
              Portfolio
            </a>
            <span className="h-4 w-px" style={{ backgroundColor: 'rgba(255,255,255,0.14)' }} />
            <span className="px-2 font-mono text-[12px]" style={{ color: 'var(--accent-dark)' }}>
              {RETAIL_PULSE.title}
            </span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="GitHub"
              className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-[13px] font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent-dark)', color: 'var(--black)' }}
            >
              GitHub
              <ArrowUpRight size={13} />
            </a>
          </div>
        </header>

        <main className="wrap pt-36 pb-28">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[760px]"
          >
            <p className="font-mono text-[12px]" style={{ color: 'var(--accent-dark)' }}>
              Case Study · In Progress · 2026
            </p>
            <h1 className="mt-4 text-[clamp(3rem,7vw,5.4rem)] leading-[1.02] font-extrabold tracking-[-0.04em]">
              {RETAIL_PULSE.title}
            </h1>
            <p
              className="font-editorial-italic mt-3 text-[clamp(1.4rem,2.8vw,2.1rem)] leading-[1.25]"
              style={{ color: '#D4D4DC' }}
            >
              {RETAIL_PULSE.subtitle}
            </p>
            <p className="mt-7 text-[17px] leading-[1.72]" style={{ color: 'var(--muted-dark)' }}>
              {RETAIL_PULSE.summary}
            </p>
          </motion.div>

          {/* Interactive Software Preview Frame */}
          <BlurReveal className="mt-16">
            <div
              className="overflow-hidden rounded-[20px] border"
              style={{ backgroundColor: 'var(--panel)', borderColor: 'var(--rule-dark)' }}
            >
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-b px-5 pt-3.5"
                style={{ borderColor: 'var(--rule-dark)' }}
              >
                <div className="flex items-center gap-1" role="tablist" aria-label="RetailPulse views">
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
                        className="rounded-t-[10px] px-4 py-2.5 font-mono text-[12px] transition-colors"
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
                <span className="hidden pb-2.5 font-mono text-[11px] sm:inline" style={{ color: '#7A7A85' }}>
                  Illustrative sample data
                </span>
              </div>

              <div className="p-7 sm:p-10" style={{ backgroundColor: 'var(--black)' }}>
                {tab === 'preview' && (
                  <>
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.06em]" style={{ color: 'var(--muted-dark)' }}>
                          Illustrative volume · {current.month}
                        </p>
                        <p className="mt-1.5 text-[clamp(2.4rem,4.8vw,3.6rem)] leading-none font-bold tracking-[-0.035em] tabular-nums">
                          {current.sales}{' '}
                          <span className="text-[18px] font-medium" style={{ color: 'var(--muted-dark)' }}>
                            units
                          </span>
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-[14px] font-medium" style={{ color: 'var(--accent-dark)' }}>
                          {current.change}
                        </p>
                        <p className="mt-1 text-[13px]" style={{ color: 'var(--muted-dark)' }}>
                          Restocked: {current.restock}
                        </p>
                      </div>
                    </div>

                    <svg viewBox="0 0 494 192" className="w-full" role="img" aria-label="Illustrative sales trend chart">
                      <defs>
                        <linearGradient id="rpTabFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#E0A3AE" stopOpacity="0.24" />
                          <stop offset="100%" stopColor="#E0A3AE" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {[36, 86, 136, 184].map((y) => (
                        <line key={y} x1="18" y1={y} x2="476" y2={y} stroke="#26262B" strokeWidth="1" />
                      ))}
                      <path d={AREA_PATH} fill="url(#rpTabFill)" />
                      <path d={RESTOCK_PATH} fill="none" stroke="#7A7A85" strokeWidth="1.6" strokeDasharray="4 6" />
                      <path d={MAIN_PATH} fill="none" stroke="#E0A3AE" strokeWidth="2.4" strokeLinecap="round" />
                      {RETAIL_PULSE.chartData.map((pt, i) => {
                        const active = i === monthIdx;
                        return (
                          <circle
                            key={pt.month}
                            cx={pt.x}
                            cy={pt.y}
                            r={active ? 6 : 3.5}
                            fill={active ? '#E0A3AE' : '#0F0F11'}
                            stroke="#E0A3AE"
                            strokeWidth="2"
                            onMouseEnter={() => setMonthIdx(i)}
                            onClick={() => setMonthIdx(i)}
                          />
                        );
                      })}
                    </svg>

                    <div className="mt-6 flex items-center justify-between gap-2">
                      {RETAIL_PULSE.chartData.map((pt, i) => {
                        const active = i === monthIdx;
                        return (
                          <button
                            key={pt.month}
                            type="button"
                            onClick={() => setMonthIdx(i)}
                            className="flex-1 rounded-[8px] py-2 font-mono text-[12px] transition-colors"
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
                  <div className="overflow-x-auto font-mono text-[13.5px] leading-[1.95]">
                    {API_SNIPPET.map((line, i) => (
                      <div key={i} className="flex gap-6 whitespace-pre">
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
                        className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                        style={{ borderColor: 'var(--rule-dark)' }}
                      >
                        <span
                          className="w-12 shrink-0 font-mono text-[12px] font-medium"
                          style={{ color: ep.method === 'POST' ? 'var(--accent-dark)' : '#A3A3AD' }}
                        >
                          {ep.method}
                        </span>
                        <code className="shrink-0 font-mono text-[13.5px]">{ep.path}</code>
                        <span className="text-[14px] sm:ml-auto sm:text-right" style={{ color: 'var(--muted-dark)' }}>
                          {ep.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </BlurReveal>

          {/* What I'm Building + Tech Stack */}
          <div className="mt-20 grid grid-cols-1 gap-16 border-t pt-16 lg:grid-cols-12" style={{ borderColor: 'var(--rule-dark)' }}>
            <BlurReveal className="lg:col-span-7">
              <h2 className="text-[26px] font-bold tracking-[-0.025em]">
                What I&rsquo;m building
              </h2>
              <ul className="mt-7 space-y-4 text-[16px] leading-[1.68]" style={{ color: '#D8D8DF' }}>
                {RETAIL_PULSE.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--accent-dark)' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </BlurReveal>

            <BlurReveal delay={0.08} className="lg:col-span-5">
              <h2 className="text-[26px] font-bold tracking-[-0.025em]">
                Technologies
              </h2>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {RETAIL_PULSE.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border px-4 py-2 font-mono text-[12.5px]"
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

              <div className="mt-12 border-t pt-8" style={{ borderColor: 'var(--rule-dark)' }}>
                <p className="text-[14px]" style={{ color: 'var(--muted-dark)' }}>
                  Follow updates or reach out with feedback.
                </p>
                <div className="mt-4 flex flex-wrap gap-5 text-[14.5px] font-semibold">
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="soft-link soft-link--dark">
                    GitHub ↗
                  </a>
                  <a href={`mailto:${PROFILE.email}`} className="soft-link soft-link--dark">
                    {PROFILE.email}
                  </a>
                </div>
              </div>
            </BlurReveal>
          </div>
        </main>
      </div>
    </MotionConfig>
  );
}
