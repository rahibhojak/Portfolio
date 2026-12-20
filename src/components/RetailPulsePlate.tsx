import { useState } from 'react';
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

export function RetailPulsePlate() {
  const [tab, setTab] = useState<'preview' | 'code' | 'routes'>('preview');
  const [monthIdx, setMonthIdx] = useState(5);
  const current = RETAIL_PULSE.chartData[monthIdx];

  return (
    <section
      id="project"
      data-band="black"
      className="w-full py-24 md:py-32"
      style={{ backgroundColor: 'var(--black)', color: 'var(--ink-dark)' }}
    >
      <div className="wrap">
        <div className="reveal-item grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[12px] font-medium" style={{ color: 'var(--accent-dark)' }}>
              Featured project · In progress
            </p>
            <h2 className="mt-3 text-[clamp(2.4rem,4.6vw,3.6rem)] leading-[1.06] font-extrabold tracking-[-0.03em]">
              {RETAIL_PULSE.title}
            </h2>
            <p
              className="font-editorial-italic mt-2 text-[clamp(1.25rem,2vw,1.55rem)] leading-[1.3]"
              style={{ color: '#D4D4DC' }}
            >
              {RETAIL_PULSE.subtitle}
            </p>

            <p className="mt-6 text-[15.5px] leading-[1.7]" style={{ color: 'var(--muted-dark)' }}>
              {RETAIL_PULSE.summary}
            </p>

            <ul className="mt-7 space-y-2.5 text-[14.5px] leading-[1.55]" style={{ color: '#D8D8DF' }}>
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

            <p className="mt-7 font-mono text-[12px] leading-relaxed" style={{ color: 'var(--muted-dark)' }}>
              {RETAIL_PULSE.stack.join(' · ')}
            </p>

            <div className="mt-8">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-[14px] font-semibold transition-colors hover:!bg-[#E0A3AE] hover:!text-[#0F0F11]"
                style={{ backgroundColor: 'var(--ink-dark)', color: 'var(--black)' }}
              >
                Follow progress on GitHub ↗
              </a>
            </div>
          </div>

          {/* Right Interactive Engineering Frame */}
          <div className="lg:col-span-7">
            <div
              className="overflow-hidden rounded-[16px] border"
              style={{ backgroundColor: 'var(--panel)', borderColor: 'var(--rule-dark)' }}
            >
              {/* Frame Tabs */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-b px-4 pt-3 pb-0"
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
                        className="rounded-t-[8px] px-3.5 py-2 font-mono text-[12px] transition-colors"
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
                <span className="hidden pb-2 font-mono text-[11px] sm:inline" style={{ color: '#7A7A85' }}>
                  sample data
                </span>
              </div>

              {/* Panel Body */}
              <div className="p-6 sm:p-7" style={{ backgroundColor: 'var(--black)' }}>
                {tab === 'preview' && (
                  <>
                    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.06em]" style={{ color: 'var(--muted-dark)' }}>
                          Illustrative volume · {current.month}
                        </p>
                        <p className="mt-1 text-[38px] leading-none font-bold tracking-[-0.03em] tabular-nums">
                          {current.sales}{' '}
                          <span className="text-[16px] font-medium" style={{ color: 'var(--muted-dark)' }}>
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

                    <svg
                      viewBox="0 0 494 192"
                      className="w-full"
                      role="img"
                      aria-label="Illustrative sales trend and restock line chart"
                    >
                      <defs>
                        <linearGradient id="rpWineFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#E0A3AE" stopOpacity="0.24" />
                          <stop offset="100%" stopColor="#E0A3AE" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {[36, 86, 136, 184].map((y) => (
                        <line
                          key={y}
                          x1="18"
                          y1={y}
                          x2="476"
                          y2={y}
                          stroke="#26262B"
                          strokeWidth="1"
                        />
                      ))}

                      <path d={AREA_PATH} fill="url(#rpWineFill)" />
                      <path
                        d={RESTOCK_PATH}
                        fill="none"
                        stroke="#7A7A85"
                        strokeWidth="1.6"
                        strokeDasharray="4 6"
                      />
                      <path d={MAIN_PATH} fill="none" stroke="#E0A3AE" strokeWidth="2.4" strokeLinecap="round" />

                      {RETAIL_PULSE.chartData.map((pt, i) => {
                        const active = i === monthIdx;
                        return (
                          <g
                            key={pt.month}
                            onMouseEnter={() => setMonthIdx(i)}
                            onClick={() => setMonthIdx(i)}
                            style={{ cursor: 'pointer' }}
                          >
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={active ? 5.5 : 3.5}
                              fill={active ? '#E0A3AE' : '#0F0F11'}
                              stroke="#E0A3AE"
                              strokeWidth="2"
                            />
                          </g>
                        );
                      })}
                    </svg>

                    <div className="mt-5 flex items-center justify-between gap-2">
                      {RETAIL_PULSE.chartData.map((pt, i) => {
                        const active = i === monthIdx;
                        return (
                          <button
                            key={pt.month}
                            type="button"
                            onClick={() => setMonthIdx(i)}
                            className="flex-1 rounded-[8px] py-1.5 font-mono text-[11.5px] transition-colors"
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
                        <code className="shrink-0 font-mono text-[12.5px]" style={{ color: 'var(--ink-dark)' }}>
                          {ep.path}
                        </code>
                        <span className="text-[13px] sm:ml-auto sm:text-right" style={{ color: 'var(--muted-dark)' }}>
                          {ep.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-2 border-t px-6 py-3 font-mono text-[11px]"
                style={{ backgroundColor: 'var(--panel)', borderColor: 'var(--rule-dark)', color: '#7A7A85' }}
              >
                <span>FastAPI · PostgreSQL · SQLAlchemy</span>
                <span>Illustrative preview · In development</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
