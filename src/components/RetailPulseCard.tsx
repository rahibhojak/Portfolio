import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Database, LineChart, Server } from 'lucide-react';
import { RETAIL_PULSE } from '../data/portfolio';

interface RetailPulseCardProps {
  onOpen: () => void;
}

const PREVIEW_STACK = ['Python', 'FastAPI', 'PostgreSQL', 'Pandas', 'NumPy'];

export function RetailPulseCard({ onOpen }: RetailPulseCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [spot, setSpot] = useState({ x: 65, y: 40, active: false });

  // Gentle tactile 3D tilt (desktop mouse only)
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const smoothX = useSpring(rawX, { stiffness: 220, damping: 26 });
  const smoothY = useSpring(rawY, { stiffness: 220, damping: 26 });
  const rotateY = useTransform(smoothX, [0, 1], [-2.6, 2.6]);
  const rotateX = useTransform(smoothY, [0, 1], [2.4, -2.4]);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set(px);
    rawY.set(py);
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  const handlePointerLeave = () => {
    rawX.set(0.5);
    rawY.set(0.5);
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <div style={{ perspective: '1200px' }} className="relative">
      {/* Soft ambient wine-rose backlight lifting the card off the dark band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-[36px] opacity-75 blur-3xl transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(ellipse 62% 58% at 68% 50%, rgba(224,163,174,0.16), rgba(136,31,53,0.14) 48%, transparent 78%)',
        }}
      />

      <motion.button
        ref={cardRef}
        type="button"
        onClick={onOpen}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        data-cursor="View"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          boxShadow:
            '0 42px 96px -26px rgba(0,0,0,0.88), 0 0 0 1px rgba(255,255,255,0.08), 0 1px 0 rgba(255,255,255,0.18) inset',
        }}
        whileTap={{ scale: 0.99 }}
        className="group relative block w-full overflow-hidden rounded-[26px] p-[1px] text-left transition-transform duration-300"
      >
        {/* Outer cursor-tracking specular border sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[26px] transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0.45,
            background: spot.active
              ? `radial-gradient(420px circle at ${spot.x}px ${spot.y}px, rgba(224,163,174,0.72), rgba(255,255,255,0.18) 38%, rgba(255,255,255,0.05) 75%)`
              : 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(224,163,174,0.22) 45%, rgba(255,255,255,0.05) 100%)',
          }}
        />

        {/* Inner Deep Velvet Surface */}
        <div
          className="relative overflow-hidden rounded-[25px] p-6 sm:p-8 lg:p-11"
          style={{
            background:
              'linear-gradient(145deg, #1E1D22 0%, #151418 52%, #111013 100%)',
          }}
        >
          {/* Inner cursor spotlight glow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spot.active ? 1 : 0,
              background: `radial-gradient(520px circle at ${spot.x}px ${spot.y}px, rgba(224,163,174,0.12), transparent 65%)`,
            }}
          />

          {/* Top machined glass highlight edge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-12 left-12 h-px"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.34), transparent)',
            }}
          />

          {/* Main Split Composition */}
          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Identity Column */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] font-medium"
                  style={{
                    backgroundColor: 'rgba(224, 163, 174, 0.1)',
                    borderColor: 'rgba(224, 163, 174, 0.28)',
                    color: 'var(--accent-dark)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: 'var(--accent-dark)',
                      boxShadow: '0 0 8px rgba(224,163,174,0.8)',
                    }}
                  />
                  In progress · 2026
                </span>
                <span
                  className="font-mono text-[11px] tracking-[0.06em] uppercase"
                  style={{ color: 'var(--muted-dark)' }}
                >
                  Full-Stack &amp; Data
                </span>
              </div>

              <h2
                className="mt-5 text-[clamp(2.35rem,5vw,3.9rem)] leading-[1.02] font-extrabold tracking-[-0.04em] transition-transform duration-500 group-hover:translate-x-1"
                style={{
                  backgroundImage:
                    'linear-gradient(180deg, #FFFFFF 22%, #D4D0D3 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {RETAIL_PULSE.title}
              </h2>

              <p
                className="font-editorial-italic mt-2.5 text-[clamp(1.22rem,2.1vw,1.62rem)] leading-[1.28]"
                style={{ color: '#D9D5D8' }}
              >
                {RETAIL_PULSE.subtitle}
              </p>

              {/* Bottom Action + Subtle Tech Pills Row */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <span
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-bold transition-all duration-300 group-hover:scale-[1.03] group-hover:!bg-[#E0A3AE] group-hover:!text-[#0F0F11] sm:w-auto"
                  style={{
                    backgroundColor: '#F7F7F5',
                    color: '#0F0F11',
                    boxShadow:
                      '0 10px 28px -10px rgba(0,0,0,0.65), 0 1px 0 rgba(255,255,255,0.9) inset',
                  }}
                >
                  Open case study
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
                <span
                  className="hidden font-mono text-[11.5px] sm:inline"
                  style={{ color: 'var(--muted-dark)' }}
                >
                  Interactive preview, code &amp; routes inside
                </span>
              </div>
            </div>

            {/* Right Recessed Preview Jewel Plate (Teaser only — full details stay in modal!) */}
            <div className="lg:col-span-5">
              <div
                className="relative overflow-hidden rounded-[18px] border p-5 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#E0A3AE]/40"
                style={{
                  background:
                    'linear-gradient(160deg, rgba(255,255,255,0.045) 0%, rgba(15,15,17,0.82) 100%)',
                  borderColor: 'rgba(255,255,255,0.1)',
                  boxShadow:
                    '0 22px 44px -22px rgba(0,0,0,0.85), 0 1px 0 rgba(255,255,255,0.12) inset',
                }}
              >
                {/* Tiny recessed top label */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[10px] tracking-[0.1em] uppercase"
                    style={{ color: 'var(--muted-dark)' }}
                  >
                    System Pulse
                  </span>
                  <span
                    className="font-mono text-[10px]"
                    style={{ color: 'var(--accent-dark)' }}
                  >
                    preview
                  </span>
                </div>

                {/* Sculptural glowing curve visual */}
                <svg
                  viewBox="0 0 280 96"
                  fill="none"
                  className="mt-4 w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="cardCurveFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E0A3AE" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="#E0A3AE" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="cardCurveStroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#9A5362" />
                      <stop offset="55%" stopColor="#E0A3AE" />
                      <stop offset="100%" stopColor="#FFFFFF" />
                    </linearGradient>
                  </defs>

                  <line x1="0" y1="24" x2="280" y2="24" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  <line x1="0" y1="54" x2="280" y2="54" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  <line x1="0" y1="84" x2="280" y2="84" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

                  <path
                    d="M 6 76 C 42 74, 58 58, 92 56 C 128 54, 146 38, 182 36 C 216 34, 240 20, 272 14 L 272 84 L 6 84 Z"
                    fill="url(#cardCurveFill)"
                  />
                  <path
                    d="M 6 68 C 44 68, 62 60, 96 58 C 132 56, 150 48, 186 44 C 222 40, 244 34, 272 28"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1.2"
                    strokeDasharray="3 5"
                  />
                  <path
                    d="M 6 76 C 42 74, 58 58, 92 56 C 128 54, 146 38, 182 36 C 216 34, 240 20, 272 14"
                    stroke="url(#cardCurveStroke)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <circle cx="272" cy="14" r="6" fill="rgba(224,163,174,0.26)" />
                  <circle cx="272" cy="14" r="3" fill="#FFFFFF" />
                </svg>

                {/* 3 miniature architecture badges */}
                <div
                  className="mt-4 grid grid-cols-3 gap-2 border-t pt-4"
                  style={{ borderColor: 'rgba(255,255,255,0.08)' }}
                >
                  <div className="flex items-center gap-1.5 font-mono text-[10.5px]" style={{ color: '#D4D4DC' }}>
                    <Server size={12} style={{ color: 'var(--accent-dark)' }} />
                    <span>REST API</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5 font-mono text-[10.5px]" style={{ color: '#D4D4DC' }}>
                    <Database size={12} style={{ color: 'var(--accent-dark)' }} />
                    <span>Postgres</span>
                  </div>
                  <div className="flex items-center justify-end gap-1.5 font-mono text-[10.5px]" style={{ color: '#D4D4DC' }}>
                    <LineChart size={12} style={{ color: 'var(--accent-dark)' }} />
                    <span>Pandas</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle Bottom Core Stack Bar */}
          <div
            className="relative z-10 mt-9 flex flex-wrap items-center justify-between gap-4 border-t pt-5"
            style={{ borderColor: 'rgba(255,255,255,0.08)' }}
          >
            <div className="flex flex-wrap items-center gap-2">
              {PREVIEW_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border px-3 py-1 font-mono text-[11px]"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    borderColor: 'rgba(255,255,255,0.1)',
                    color: '#C8C8D2',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
            <span
              className="font-mono text-[11px] tracking-[0.06em] uppercase"
              style={{ color: 'var(--muted-dark)' }}
            >
              Case Study · 01
            </span>
          </div>
        </div>
      </motion.button>
    </div>
  );
}
