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
      data-band="black"
      className="w-full py-24 md:py-32"
      style={{ backgroundColor: 'var(--black)', color: 'var(--ink-on-dark)' }}
    >
      <div className="gallery-shell">
        {/* Top exhibition bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-5"
          style={{ borderColor: 'var(--rule-dark)' }}
        >
          <span className="meta-label flex items-center gap-2.5" style={{ color: 'var(--muted-on-dark)' }}>
            <span className="micro-sq micro-sq--dark" aria-hidden="true" />
            {RETAIL_PULSE.code}
          </span>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPlateMode('curve')}
              className="meta-label pb-1 transition-colors"
              style={{
                color: plateMode === 'curve' ? 'var(--ink-on-dark)' : 'var(--muted-on-dark)',
                borderBottom:
                  plateMode === 'curve' ? '1px solid var(--accent-on-dark)' : '1px solid transparent',
              }}
            >
              01 Curve
            </button>
            <button
              type="button"
              onClick={() => setPlateMode('flow')}
              className="meta-label pb-1 transition-colors"
              style={{
                color: plateMode === 'flow' ? 'var(--ink-on-dark)' : 'var(--muted-on-dark)',
                borderBottom:
                  plateMode === 'flow' ? '1px solid var(--accent-on-dark)' : '1px solid transparent',
              }}
            >
              02 Flow
            </button>
          </div>
        </div>

        {/* Split Exhibition Spread */}
        <div className="mt-14 grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-editorial text-[clamp(3.2rem,6.6vw,5.4rem)] leading-[0.98] tracking-[-0.02em]">
              {RETAIL_PULSE.title}
            </h2>
            <p
              className="font-editorial mt-3 text-[clamp(1.4rem,2.4vw,1.9rem)] italic"
              style={{ color: 'var(--accent-on-dark)' }}
            >
              {RETAIL_PULSE.subtitle}
            </p>

            <p className="mt-7 max-w-[42ch] text-[15px] leading-[1.7]" style={{ color: 'var(--muted-on-dark)' }}>
              {RETAIL_PULSE.pitch}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setSpecOpen((prev) => !prev)}
                aria-expanded={specOpen}
                className="meta-label inline-flex items-center gap-3 border px-5 py-3.5 transition-colors hover:border-[#6E1E2B] hover:bg-[#6E1E2B]"
                style={{
                  borderColor: specOpen ? 'var(--accent)' : 'rgba(255,255,255,0.34)',
                  backgroundColor: specOpen ? 'var(--accent)' : 'transparent',
                  color: 'var(--ink-on-dark)',
                }}
              >
                {specOpen ? 'Hide Specification —' : 'Inspect Specification +'}
              </button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="meta-label pb-1 transition-colors hover:text-white"
                style={{ color: 'var(--muted-on-dark)', borderBottom: '1px solid var(--rule-dark)' }}
              >
                GitHub ↗
              </a>
            </div>
          </div>

          {/* Interactive Obsidian-Lift Data Plate */}
          <div
            className="border p-6 sm:p-8 lg:col-span-7"
            style={{ borderColor: 'var(--rule-dark)', backgroundColor: 'var(--obsidian-lift)' }}
          >
            {plateMode === 'curve' ? (
              <>
                <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className="meta-label" style={{ color: 'var(--muted-on-dark)' }}>
                      ILLUSTRATIVE SAMPLE · {selected.month}
                    </p>
                    <p className="metric-numeral mt-2 text-[clamp(2.6rem,4.6vw,3.8rem)]" style={{ color: 'var(--ink-on-dark)' }}>
                      {selected.sales}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="meta-label" style={{ color: 'var(--accent-on-dark)' }}>
                      {selected.trend}
                    </p>
                    <p className="meta-label mt-1" style={{ color: 'var(--muted-on-dark)' }}>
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
                    <linearGradient id="rpWineGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6E1E2B" stopOpacity="0.52" />
                      <stop offset="100%" stopColor="#6E1E2B" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {[40, 92, 144, 198].map((y) => (
                    <line
                      key={y}
                      x1="20"
                      y1={y}
                      x2="488"
                      y2={y}
                      stroke="rgba(255,255,255,0.09)"
                      strokeWidth="1"
                    />
                  ))}

                  <path d={AREA_PATH} fill="url(#rpWineGrad)" />
                  <path
                    d={RESTOCK_PATH}
                    fill="none"
                    stroke="#CFA1A8"
                    strokeWidth="1.4"
                    strokeDasharray="4 6"
                  />
                  <path d={MAIN_PATH} fill="none" stroke="#FFFFFF" strokeWidth="1.8" />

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
                            stroke="rgba(255,255,255,0.2)"
                            strokeWidth="1"
                          />
                        )}
                        <rect
                          x={pt.x - (active ? 4 : 2.5)}
                          y={pt.y - (active ? 4 : 2.5)}
                          width={active ? 8 : 5}
                          height={active ? 8 : 5}
                          fill={active ? '#FFFFFF' : '#141416'}
                          stroke={active ? '#FFFFFF' : '#A6A6AB'}
                          strokeWidth="1.4"
                        />
                      </g>
                    );
                  })}
                </svg>

                <div
                  className="mt-5 flex items-center justify-between border-t pt-4"
                  style={{ borderColor: 'var(--rule-dark)' }}
                >
                  {RETAIL_PULSE.curve.map((pt, i) => (
                    <button
                      key={pt.month}
                      type="button"
                      onClick={() => setMonthIdx(i)}
                      className="meta-label px-1 py-1 transition-colors"
                      style={{
                        color: i === monthIdx ? 'var(--ink-on-dark)' : 'var(--muted-on-dark)',
                        borderBottom:
                          i === monthIdx ? '1px solid var(--accent-on-dark)' : '1px solid transparent',
                      }}
                    >
                      {pt.month}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="grid grid-cols-1 gap-px sm:grid-cols-2" style={{ backgroundColor: 'var(--rule-dark)' }}>
                {RETAIL_PULSE.flow.map((item) => (
                  <div
                    key={item.step}
                    className="flex flex-col justify-between gap-6 p-6"
                    style={{ backgroundColor: 'var(--black)' }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="meta-label" style={{ color: 'var(--accent-on-dark)' }}>
                        {item.step}
                      </span>
                      <svg viewBox="0 0 28 10" className="h-2.5 w-7" fill="none" aria-hidden="true">
                        <line x1="0" y1="5" x2="26" y2="5" stroke="#CFA1A8" strokeWidth="1" className="flow-dash" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-editorial text-[28px] leading-[1.08]" style={{ color: 'var(--ink-on-dark)' }}>
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[13px]" style={{ color: 'var(--muted-on-dark)' }}>
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Expandable Specification Drawer */}
        {specOpen && (
          <div className="mt-14 border-t pt-12" style={{ borderColor: 'var(--rule-dark)' }}>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <div>
                <p className="meta-label mb-3" style={{ color: 'var(--accent-on-dark)' }}>
                  01 · Problem
                </p>
                <p className="text-[14.5px] leading-[1.72]" style={{ color: 'var(--muted-on-dark)' }}>
                  {RETAIL_PULSE.problem}
                </p>
              </div>
              <div>
                <p className="meta-label mb-3" style={{ color: 'var(--accent-on-dark)' }}>
                  02 · Methodology
                </p>
                <p className="text-[14.5px] leading-[1.72]" style={{ color: 'var(--muted-on-dark)' }}>
                  {RETAIL_PULSE.methodology}
                </p>
              </div>
            </div>

            <div className="mt-12 overflow-x-auto">
              <p className="meta-label mb-3" style={{ color: 'var(--ink-on-dark)' }}>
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
                        style={{ color: ep.method === 'POST' ? 'var(--accent-on-dark)' : 'var(--muted-on-dark)' }}
                      >
                        {ep.method}
                      </td>
                      <td className="font-mono text-[12.5px]" style={{ color: 'var(--ink-on-dark)' }}>
                        {ep.path}
                      </td>
                      <td style={{ color: 'var(--muted-on-dark)' }}>{ep.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6"
              style={{ borderColor: 'var(--rule-dark)' }}
            >
              <span className="meta-label" style={{ color: 'var(--muted-on-dark)' }}>
                {RETAIL_PULSE.stack}
              </span>
              <button
                type="button"
                onClick={() => setSpecOpen(false)}
                className="meta-label transition-colors hover:text-white"
                style={{ color: 'var(--accent-on-dark)' }}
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
