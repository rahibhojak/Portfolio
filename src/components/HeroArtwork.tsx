/* Bespoke Bauhaus × Matplotlib geometric print artwork for the Hero cover */
export function HeroArtwork() {
  return (
    <figure className="relative flex flex-col border" style={{ borderColor: 'var(--rule)', backgroundColor: 'var(--surface)' }}>
      {/* Top coordinate rule */}
      <div
        className="flex items-center justify-between border-b px-5 py-3"
        style={{ borderColor: 'var(--rule)' }}
      >
        <span className="meta-label" style={{ color: 'var(--muted)' }}>
          FIG. 01 — DATA &amp; STRUCTURE
        </span>
        <span className="meta-label flex items-center gap-2" style={{ color: 'var(--accent)' }}>
          <span className="micro-sq" aria-hidden="true" />
          2026
        </span>
      </div>

      {/* Architectural SVG Composition */}
      <div className="relative aspect-square w-full overflow-hidden p-4 sm:p-6">
        <svg
          viewBox="0 0 420 420"
          fill="none"
          className="h-full w-full"
          role="img"
          aria-label="Minimal architectural print with concentric arcs, coordinate grid, and sweeping terracotta data curve"
        >
          {/* Delicate coordinate grid */}
          {[60, 110, 160, 210, 260, 310, 360].map((v) => (
            <g key={v}>
              <line x1={v} y1="24" x2={v} y2="396" stroke="#DCD7CD" strokeWidth="1" />
              <line x1="24" y1={v} x2="396" y2={v} stroke="#DCD7CD" strokeWidth="1" />
            </g>
          ))}

          {/* Outer hairline frame */}
          <rect x="24" y="24" width="372" height="372" stroke="#1A1918" strokeOpacity="0.18" strokeWidth="1" />

          {/* Architectural circle & slow orbiting dashed meridian */}
          <circle cx="210" cy="210" r="142" stroke="#1A1918" strokeWidth="1" strokeOpacity="0.28" />
          <g className="orbit-ring">
            <circle
              cx="210"
              cy="210"
              r="116"
              stroke="#8C3B2B"
              strokeWidth="1"
              strokeDasharray="3 7"
              strokeOpacity="0.65"
            />
            <rect x="207" y="91" width="6" height="6" fill="#8C3B2B" />
          </g>

          {/* Bold tonal disc */}
          <circle cx="210" cy="210" r="72" fill="#1A1918" />

          {/* Editorial R monogram carved in warm limestone */}
          <text
            x="210"
            y="227"
            textAnchor="middle"
            fill="#F7F5F0"
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: '64px',
              fontStyle: 'italic',
            }}
          >
            R.
          </text>

          {/* Sweeping data-inspired wave cutting across the print */}
          <path
            d="M 24 316 C 98 310, 128 264, 178 242 C 234 218, 252 146, 316 116 C 350 100, 376 84, 396 66"
            stroke="#8C3B2B"
            strokeWidth="2.2"
          />

          {/* Anchor tick markers on the curve */}
          <circle cx="178" cy="242" r="4" fill="#F7F5F0" stroke="#8C3B2B" strokeWidth="1.8" />
          <circle cx="316" cy="116" r="4" fill="#F7F5F0" stroke="#8C3B2B" strokeWidth="1.8" />
          <rect x="392" y="62" width="6" height="6" fill="#8C3B2B" />

          {/* Architectural vertical/horizontal ticks */}
          <line x1="210" y1="24" x2="210" y2="54" stroke="#1A1918" strokeWidth="1.2" />
          <line x1="210" y1="366" x2="210" y2="396" stroke="#1A1918" strokeWidth="1.2" />
          <line x1="24" y1="210" x2="54" y2="210" stroke="#1A1918" strokeWidth="1.2" />
          <line x1="366" y1="210" x2="396" y2="210" stroke="#1A1918" strokeWidth="1.2" />

          {/* Quiet coordinate labels */}
          <text
            x="34"
            y="42"
            fill="#6E6A63"
            style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', letterSpacing: '0.08em' }}
          >
            21.17° N
          </text>
          <text
            x="386"
            y="386"
            textAnchor="end"
            fill="#6E6A63"
            style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '9px', letterSpacing: '0.08em' }}
          >
            72.83° E
          </text>
        </svg>
      </div>

      {/* Bottom caption line */}
      <figcaption
        className="flex items-center justify-between border-t px-5 py-3"
        style={{ borderColor: 'var(--rule)' }}
      >
        <span className="meta-label" style={{ color: 'var(--muted)' }}>
          PYTHON · ANALYTICS · BACKEND
        </span>
        <span className="meta-label" style={{ color: 'var(--ink)' }}>
          SURAT, IN
        </span>
      </figcaption>
    </figure>
  );
}
