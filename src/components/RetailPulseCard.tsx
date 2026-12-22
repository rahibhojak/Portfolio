import { ArrowUpRight } from 'lucide-react';
import { LAB_WORK, RETAIL_PULSE } from '../data/portfolio';

interface RetailPulseCardProps {
  onOpen: () => void;
}

export function RetailPulseCard({ onOpen }: RetailPulseCardProps) {
  return (
    <div className="space-y-10">
      {/* Compact Flat Architectural Project Row — all details live inside the popup */}
      <button
        type="button"
        onClick={onOpen}
        data-cursor="Open"
        className="group flex w-full flex-col justify-between gap-6 border px-5 py-7 text-left transition-colors duration-200 hover:border-[#E0A3AE] hover:bg-[#17171B] sm:flex-row sm:items-center sm:px-8 sm:py-8"
        style={{
          backgroundColor: '#131316',
          borderColor: 'var(--rule-dark)',
        }}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            <span style={{ color: '#7D7D87' }}>{RETAIL_PULSE.ref}</span>
            <span style={{ color: '#3E3E47' }} aria-hidden="true">/</span>
            <span style={{ color: 'var(--accent-dark)' }}>{RETAIL_PULSE.status}</span>
          </div>

          <h2
            className="mt-2.5 text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.05] font-extrabold tracking-[-0.035em] transition-colors group-hover:text-[#E0A3AE]"
            style={{ color: 'var(--ink-dark)' }}
          >
            {RETAIL_PULSE.title}
          </h2>

          <p
            className="font-editorial-italic mt-1.5 text-[clamp(1.05rem,1.6vw,1.25rem)] leading-[1.35]"
            style={{ color: '#C8C8D2' }}
          >
            {RETAIL_PULSE.subtitle}
          </p>
        </div>

        <span
          className="inline-flex shrink-0 items-center justify-center gap-2 border px-5 py-2.5 font-mono text-[12px] font-medium transition-colors group-hover:!border-[#E0A3AE] group-hover:!bg-[#E0A3AE] group-hover:!text-[#0F0F11]"
          style={{
            borderColor: 'var(--rule-dark)',
            color: 'var(--ink-dark)',
            backgroundColor: '#0F0F11',
          }}
        >
          View details
          <ArrowUpRight size={14} />
        </span>
      </button>

      {/* Compact Honest Practice Ledger — 1 tight line per item */}
      <div>
        <div
          className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-3"
          style={{ borderColor: 'var(--rule-dark)' }}
        >
          <span
            className="font-mono text-[10.5px] tracking-[0.12em] uppercase"
            style={{ color: '#7D7D87' }}
          >
            Practice &amp; coursework
          </span>
          <span className="font-mono text-[10.5px]" style={{ color: '#7D7D87' }}>
            Ongoing
          </span>
        </div>

        <ul
          className="divide-y divide-[#2C2C33] border-b"
          style={{ borderColor: 'var(--rule-dark)' }}
        >
          {LAB_WORK.map((entry) => (
            <li
              key={entry.ref}
              className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
            >
              <span
                className="font-mono text-[11px] sm:col-span-2"
                style={{ color: '#7D7D87' }}
              >
                {entry.ref}
              </span>
              <span
                className="text-[15.5px] font-semibold tracking-[-0.015em] sm:col-span-4"
                style={{ color: 'var(--ink-dark)' }}
              >
                {entry.title}
              </span>
              <span
                className="font-mono text-[11.5px] sm:col-span-4"
                style={{ color: 'var(--muted-dark)' }}
              >
                {entry.stack}
              </span>
              <span
                className="font-mono text-[11px] sm:col-span-2 sm:text-right"
                style={{ color: 'var(--accent-dark)' }}
              >
                {entry.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}