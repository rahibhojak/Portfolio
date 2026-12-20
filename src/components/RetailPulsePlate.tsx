import { useState } from 'react';
import { PROFILE, RETAIL_PULSE } from '../data/portfolio';

const MAIN_PATH =
  'M 34 170 C 78 160, 96 150, 122 144 C 158 135, 178 128, 210 122 C 248 114, 266 106, 298 96 C 334 84, 354 76, 386 68 C 422 58, 448 48, 474 38';
const RESTOCK_PATH =
  'M 34 156 C 78 158, 96 152, 122 148 C 158 140, 178 136, 210 132 C 248 126, 266 118, 298 112 C 334 104, 354 94, 386 88 C 422 80, 448 70, 474 62';
const AREA_PATH = `${MAIN_PATH} L 474 198 L 34 198 Z`;

export function RetailPulsePlate() {
  const [plateMode, setPlateMode] = useState<'curve' | 'flow'>('curve');
  const [monthIdx, setMonthIdx] = useState(5);
  const [specOpen, setSpecOpen] = useState(false);

  const selected = RETAIL_PULSE.curve[monthIdx];

  return (
    <section
      id="work"
      className="w-full py-24 md:py-32"
      style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
    >
      <div className="gallery-shell">
        {/* Top exhibition folio bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-5"
          style={{ borderColor: 'var(--ink-rule)' }}
        >
          <span className="meta-label flex items-center gap-2.5" style={{ color: 'var(--ink-muted)' }}>
            <span className="micro-sq" aria-hidden="true" />
            {RETAIL_PULSE.code}
          </span>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPlateMode('curve')}
              className="meta-label pb-1 transition-colors"
              style={{
                color: plateMode === 'curve' ? 'var(--bg)' : 'var(--ink-muted)',
                borderBottom: plateMode === 'curve' ? '1px solid var(--accent)' : '1px solid transparent',
              }}
            >
              01 Curve
            </button>
            <button
              type="button"
              onClick={() => setPlateMode('flow')}
              className="meta-label pb-1 transition-colors"
              style={{
                color: plateMode === 'flow' ? 'var(--bg)' : 'var(--ink-muted)',
                borderBottom: plateMode === 'flow' ? '1px solid var(--accent)' : '1px solid transparent',
              }}
            >
              02 Flow
            </button>
          </div>
        </div>

        {/* Dramatic Split Exhibition Spread */}
        <div className="mt-14 grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative (5 Cols) */}
          <div className="lg:col-span-5">
            <h2 className="font-editorial text-[clamp(3.2rem,6.6vw,5.4rem)] leading-[0.98] tracking-[-0.02em]">
              {RETAIL_PULSE.title}
            </h2>
            <p
              className="font-editorial mt-3 text-[clamp(1.4rem,2.4vw,1.9rem)] italic"
              style={{ color: 'var(--accent-light)' }}
            >
              {RETAIL_PULSE.subtitle}
            </p>

            <p className="mt-7 max-w-[42ch] text-[15px] leading-[1.7]" style={{ color: 'var(--ink-muted)' }}>
              {RETAIL_PULSE.pitch}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setSpecOpen((prev) => !prev)}
                aria-expanded={specOpen}
                className="meta-label inline-flex items-center gap-3 border px-5 py-3.5 transition-colors hover:border-[#8C3B2B] hover:bg-[#8C3B2B]"
                style={{
                  borderColor: specOpen ? 'var(--accent)' : 'rgba(247,245,240,0.4)',
                  backgroundColor: specOpen ? 'var(--accent)' : 'transparent',
                  color: 'var(--bg)',
                }}
              >
                {specOpen ? 'Hide Specification —' : 'Inspect Specification +'}
              </button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="meta-label pb-1 transition-colors hover:text-[#F7F5F0]"
                style={{ color: 'var(--ink-muted)', borderBottom: '1px solid var(--ink-rule)' }}
              >
                GitHub ↗
              </a>
            </div>
          </div>

          {/* Right Interactive Gallery Plate (7 Cols) */}
          <div
            className="border p-6 sm:p-8 lg:col-span-7"
            style={{ borderColor: 'var(--ink-rule)', backgroundColor: 'rgba(247, 245, 240, 0.025)' }}
          >
            {plateMode === 'curve' ? (
              <>
                <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className="meta-label" style={{ color: 'var(--ink-muted)' }}>
                      ILLUSTRATIVE SAMPLE · {selected.month}
                    </p>
                    <p className="metric-numeral mt-2 text-[clamp(2.6rem,4.6vw,3.8rem)]" style={{ color: 'var(--bg)' }}>
                      {selected.sales}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="meta-label" style={{ color: 'var(--accent-light)' }}>
                      {selected.trend}
                    </p>
                    <p className="meta-label mt-1" style={{ color: 'var(--ink-muted)' }}>
                      Restocked: {selected.stocked}
                    </p>
                  </div>
                </div>

                <svg
                  viewBox="0 0 508 206"
                  className="w-full"
                  role="img"
                  aria-label="Smooth illustrative sales velocity and replenishment curve"
                >
                  <defs>
                    <linearGradient id="rpTerracotta" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8C3B2B" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#8C3B2B" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {[40, 92, 144, 198].map((y) => (
                    <line
                      key={y}
                      x1="20"
                      y1={y}
                      x2="488"
                      y2={y}
                      stroke="rgba(247,245,240,0.1)"
                      strokeWidth="1"
                    />
                  ))}

                  <path d={AREA_PATH} fill="url(#rpTerracotta)" />
                  <path
                    d={RESTOCK_PATH}
                    fill="none"
                    stroke="#8C3B2B"
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                  />
                  <path d={MAIN_PATH} fill="none" stroke="#F7F5F0" strokeWidth="1.8" />

                  {RETAIL_PULSE.curve.map((pt, i) => {
                    const active = i === monthIdx;
                    return (
                      <g
                        key={pt.month}
                        onMouseEnter={() => setMonthIdx(i)}
                        onClick={() => setMonthIdx(i)}
                        style={{ cursor: 'pointer' }}
                      >
                        {active && (
                          <line
                            x1={pt.x}
                            y1={pt.y}
                            x2={pt.x}
                            y2="198"
                            stroke="rgba(247,245,240,0.22)"
                            strokeWidth="1"
                          />
                        )}
                        <rect
                          x={pt.x - (active ? 4 : 2.5)}
                          y={pt.y - (active ? 4 : 2.5)}
                          width={active ? 8 : 5}
                          height={active ? 8 : 5}
                          fill={active ? '#F7F5F0' : '#1A1918'}
                          stroke={active ? '#F7F5F0' : '#A6A097'}
                          strokeWidth="1.4"
                        />
                      </g>
                    );
                  })}
                </svg>

                <div
                  className="mt-5 flex items-center justify-between border-t pt-4"
                  style={{ borderColor: 'var(--ink-rule)' }}
                >
                  {RETAIL_PULSE.curve.map((pt, i) => (
                    <button
                      key={pt.month}
                      type="button"
                      onClick={() => setMonthIdx(i)}
                      className="meta-label px-1 py-1 transition-colors"
                      style={{
                        color: i === monthIdx ? 'var(--bg)' : 'var(--ink-muted)',
                        borderBottom: i === monthIdx ? '1px solid var(--accent)' : '1px solid transparent',
                      }}
                    >
                      {pt.month}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="grid grid-cols-1 gap-px sm:grid-cols-2" style={{ backgroundColor: 'var(--ink-rule)' }}>
                {RETAIL_PULSE.flow.map((item) => (
                  <div
                    key={item.step}
                    className="flex flex-col justify-between gap-6 p-6"
                    style={{ backgroundColor: 'var(--ink)' }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="meta-label" style={{ color: 'var(--accent-light)' }}>
                        {item.step}
                      </span>
                      <svg viewBox="0 0 28 10" className="h-2.5 w-7" fill="none" aria-hidden="true">
                        <line x1="0" y1="5" x2="26" y2="5" stroke="#8C3B2B" strokeWidth="1" className="flow-dash" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-editorial text-[28px] leading-[1.08]" style={{ color: 'var(--bg)' }}>
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[13px]" style={{ color: 'var(--ink-muted)' }}>
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Expandable Specification Drawer (Hidden by default so page stays airy & editorial) */}
        {specOpen && (
          <div
            className="mt-14 border-t pt-12"
            style={{ borderColor: 'var(--ink-rule)' }}
          >
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <div>
                <p className="meta-label mb-3" style={{ color: 'var(--accent-light)' }}>
                  01 · Problem
                </p>
                <p className="text-[14.5px] leading-[1.72]" style={{ color: 'var(--ink-muted)' }}>
                  {RETAIL_PULSE.problem}
                </p>
              </div>
              <div>
                <p className="meta-label mb-3" style={{ color: 'var(--accent-light)' }}>
                  02 · Methodology
                </p>
                <p className="text-[14.5px] leading-[1.72]" style={{ color: 'var(--ink-muted)' }}>
                  {RETAIL_PULSE.methodology}
                </p>
              </div>
            </div>

            <div className="mt-12 overflow-x-auto">
              <p className="meta-label mb-3" style={{ color: 'var(--bg)' }}>
                REST API Specification
              </p>
              <table className="spec-table min-w-[560px]">
                <thead>
                  <tr>
                    <th scope="col" className="w-[82px]">Method</th>
                    <th scope="col" className="w-[230px]">Endpoint</th>
                    <th scope="col">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {RETAIL_PULSE.endpoints.map((ep) => (
                    <tr key={ep.path}>
                      <td
                        className="font-mono text-[11px] tracking-[0.08em]"
                        style={{ color: ep.method === 'POST' ? 'var(--accent-light)' : 'var(--ink-muted)' }}
                      >
                        {ep.method}
                      </td>
                      <td className="font-mono text-[12.5px]" style={{ color: 'var(--bg)' }}>
                        {ep.path}
                      </td>
                      <td style={{ color: 'var(--ink-muted)' }}>{ep.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6"
              style={{ borderColor: 'var(--ink-rule)' }}
            >
              <span className="meta-label" style={{ color: 'var(--ink-muted)' }}>
                {RETAIL_PULSE.stack}
              </span>
              <button
                type="button"
                onClick={() => setSpecOpen(false)}
                className="meta-label transition-colors hover:text-[#F7F5F0]"
                style={{ color: 'var(--accent-light)' }}
              >
                Collapse —
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
