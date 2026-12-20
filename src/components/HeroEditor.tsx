import { useState } from 'react';
import { HERO_FILES } from '../data/portfolio';

export function HeroEditor() {
  const [activeIdx, setActiveIdx] = useState(0);
  const file = HERO_FILES[activeIdx];

  const getLineColor = (tone?: string) => {
    if (tone === 'comment') return '#7A7A85';
    if (tone === 'accent') return 'var(--accent-dark)';
    if (tone === 'key') return '#D8D8DF';
    return 'var(--ink-dark)';
  };

  return (
    <div
      className="overflow-hidden rounded-[16px] border"
      style={{
        backgroundColor: 'var(--black)',
        borderColor: 'var(--rule-dark)',
        color: 'var(--ink-dark)',
      }}
    >
      {/* File Tabs */}
      <div
        className="flex items-center justify-between border-b px-3 pt-2.5"
        style={{ backgroundColor: 'var(--panel)', borderColor: 'var(--rule-dark)' }}
      >
        <div className="flex items-center gap-1" role="tablist" aria-label="Profile Python files">
          {HERO_FILES.map((tab, i) => {
            const active = i === activeIdx;
            return (
              <button
                key={tab.name}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIdx(i)}
                className="rounded-t-[8px] px-3.5 py-2 font-mono text-[12px] transition-colors"
                style={{
                  backgroundColor: active ? 'var(--black)' : 'transparent',
                  color: active ? 'var(--ink-dark)' : 'var(--muted-dark)',
                  borderTop: active ? '1px solid var(--accent-dark)' : '1px solid transparent',
                }}
              >
                {tab.name}
              </button>
            );
          })}
        </div>

        <span className="hidden pr-2 font-mono text-[11px] sm:inline" style={{ color: '#7A7A85' }}>
          {file.caption}
        </span>
      </div>

      {/* Code Lines */}
      <div className="overflow-x-auto px-5 py-6 font-mono text-[13px] leading-[1.85] sm:px-6">
        {file.lines.map((line, i) => (
          <div key={`${file.name}-${i}`} className="flex gap-5 whitespace-pre">
            <span
              aria-hidden="true"
              className="w-4 shrink-0 text-right select-none"
              style={{ color: '#52525B' }}
            >
              {i + 1}
            </span>
            <span style={{ color: getLineColor(line.tone) }}>
              {line.text || '\u00A0'}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom status bar */}
      <div
        className="flex items-center justify-between border-t px-5 py-2.5 font-mono text-[11px]"
        style={{
          backgroundColor: 'var(--panel)',
          borderColor: 'var(--rule-dark)',
          color: 'var(--muted-dark)',
        }}
      >
        <span>{file.name}</span>
        <span style={{ color: 'var(--accent-dark)' }}>UTF-8 · Python</span>
      </div>
    </div>
  );
}
