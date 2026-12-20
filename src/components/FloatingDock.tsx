import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Check, Copy, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

interface FloatingDockProps {
  activeId: string;
  onDark: boolean;
  onNavigate: (id: string) => void;
}

const RING_RADIUS = 17.5;

export function FloatingDock({ activeId, onDark, onNavigate }: FloatingDockProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [copiedMail, setCopiedMail] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [scrollPct, setScrollPct] = useState(0);
  const dockRef = useRef<HTMLDivElement>(null);
  const copyTimer = useRef<number | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollPct(Math.round(Math.min(Math.max(latest, 0), 1) * 100));
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleLink = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = dockRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleCopyMobile = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
      }
      setCopiedMail(true);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopiedMail(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const dockBg = onDark ? 'rgba(18, 18, 21, 0.84)' : 'rgba(246, 246, 244, 0.86)';
  const dockBorder = onDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(17, 17, 19, 0.13)';
  const dockInk = onDark ? 'var(--ink-dark)' : 'var(--ink)';
  const dockMuted = onDark ? 'var(--muted-dark)' : 'var(--muted)';
  const dockAccent = onDark ? 'var(--accent-dark)' : 'var(--accent)';
  const activePillBg = onDark ? 'rgba(224, 163, 174, 0.14)' : 'rgba(17, 17, 19, 0.065)';
  const activePillBorder = onDark ? 'rgba(224, 163, 174, 0.34)' : 'rgba(136, 31, 53, 0.22)';
  const hoverPillBg = onDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(17, 17, 19, 0.04)';
  const spotlightColor = onDark
    ? 'rgba(224, 163, 174, 0.16)'
    : 'rgba(136, 31, 53, 0.09)';

  const currentSectionLabel =
    NAV_LINKS.find((item) => item.id === activeId)?.label || PROFILE.fullName;

  return (
    <>
      <motion.header
        initial={{ y: -26, opacity: 0, filter: 'blur(12px)' }}
        animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 left-1/2 z-[220] w-fit max-w-[calc(100vw-20px)] -translate-x-1/2 sm:top-5"
      >
        <motion.div
          ref={dockRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
          animate={{ scale: scrolled ? 0.965 : 1 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-full border backdrop-blur-2xl backdrop-saturate-150 transition-colors duration-500"
          style={{
            backgroundColor: dockBg,
            borderColor: dockBorder,
            boxShadow: onDark ? 'var(--shadow-dock-dark)' : 'var(--shadow-dock-light)',
          }}
        >
          {/* Mouse-tracking spotlight glass sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spotlight.active ? 1 : 0,
              background: `radial-gradient(190px circle at ${spotlight.x}px ${spotlight.y}px, ${spotlightColor}, transparent 70%)`,
            }}
          />

          {/* Top machined specular highlight line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-6 left-6 h-px"
            style={{
              background: onDark
                ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.95), transparent)',
            }}
          />

          <div className="relative z-10 flex items-center gap-1.5 px-2 py-1.5 sm:gap-2">
            {/* Monogram Orb + Live Circular Scroll Progress Ring */}
            <button
              type="button"
              onClick={() => handleLink('top')}
              data-cursor="Top"
              aria-label={`Back to top (${scrollPct}% read)`}
              className="group relative grid h-10 w-10 shrink-0 place-items-center rounded-full"
            >
              {/* Circular SVG progress track & animated wine arc */}
              <svg
                viewBox="0 0 40 40"
                className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="20"
                  cy="20"
                  r={RING_RADIUS}
                  fill="none"
                  stroke={onDark ? 'rgba(255,255,255,0.12)' : 'rgba(17,17,19,0.1)'}
                  strokeWidth="1.5"
                />
                <motion.circle
                  cx="20"
                  cy="20"
                  r={RING_RADIUS}
                  fill="none"
                  stroke={dockAccent}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  style={{ pathLength: smoothProgress }}
                />
              </svg>

              {/* Inner sculpted monogram badge */}
              <span
                className="grid h-[30px] w-[30px] place-items-center rounded-full transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-12"
                style={{
                  backgroundColor: onDark ? 'var(--ink-dark)' : 'var(--black)',
                  color: onDark ? 'var(--black)' : 'var(--pure)',
                }}
              >
                <span className="text-[11.5px] font-extrabold tracking-[-0.04em]">
                  {PROFILE.initials}
                  <span style={{ color: onDark ? 'var(--accent)' : 'var(--accent-dark)' }}>.</span>
                </span>
              </span>
            </button>

            {/* Desktop Sliding Hover + Active Pill Navigation */}
            <nav
              aria-label="Main navigation"
              onMouseLeave={() => setHoveredNav(null)}
              className="mx-1 hidden items-center gap-0.5 md:flex"
            >
              {NAV_LINKS.map((item, idx) => {
                const active = activeId === item.id;
                const hovered = hoveredNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLink(item.id)}
                    onMouseEnter={() => setHoveredNav(item.id)}
                    className="relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-200"
                    style={{ color: active || hovered ? dockInk : dockMuted }}
                  >
                    {/* Soft magnetic ghost hover pill */}
                    {hovered && !active && (
                      <motion.span
                        layoutId="dockHoverPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: hoverPillBg }}
                      />
                    )}

                    {/* Crisp active section pill */}
                    {active && (
                      <motion.span
                        layoutId="dockActivePill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full border"
                        style={{
                          backgroundColor: activePillBg,
                          borderColor: activePillBorder,
                        }}
                      />
                    )}

                    <span
                      className="relative z-10 font-mono text-[10px] transition-colors"
                      style={{ color: active ? dockAccent : dockMuted, opacity: active ? 1 : 0.68 }}
                    >
                      0{idx + 1}
                    </span>
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <span
              aria-hidden="true"
              className="mx-0.5 hidden h-5 w-px md:block"
              style={{ backgroundColor: dockBorder }}
            />

            {/* Subtle live scroll percentage on scrolled desktop */}
            <AnimatePresence initial={false}>
              {scrolled && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="hidden overflow-hidden font-mono text-[11px] tabular-nums lg:inline-block"
                  style={{ color: dockMuted }}
                  aria-hidden="true"
                >
                  <span className="px-1.5">{String(scrollPct).padStart(2, '0')}%</span>
                </motion.span>
              )}
            </AnimatePresence>

            {/* Primary CTA Button */}
            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor="Mail"
              className="group hidden items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:inline-flex"
              style={{
                backgroundColor: dockAccent,
                color: onDark ? 'var(--black)' : 'var(--pure)',
              }}
            >
              Say hi
              <ArrowUpRight
                size={13}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            {/* Mobile Dynamic Active Section Label + Toggle */}
            <div className="flex min-w-0 items-center gap-2 px-2 md:hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentSectionLabel}
                  initial={{ opacity: 0, y: 4, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -4, filter: 'blur(4px)' }}
                  transition={{ duration: 0.22 }}
                  className="truncate text-[13.5px] font-bold tracking-[-0.02em]"
                  style={{ color: dockInk }}
                >
                  {currentSectionLabel}
                </motion.span>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors md:hidden"
              style={{
                backgroundColor: activePillBg,
                borderColor: dockBorder,
                color: dockInk,
              }}
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </motion.div>
      </motion.header>

      {/* Mobile Fullscreen Blurred Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, filter: 'blur(16px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(16px)' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[210] flex flex-col justify-between overflow-y-auto px-7 pt-28 pb-12 backdrop-blur-2xl md:hidden"
            style={{ backgroundColor: 'rgba(15, 15, 17, 0.95)', color: 'var(--ink-dark)' }}
          >
            <nav aria-label="Mobile navigation" className="border-t" style={{ borderColor: 'var(--rule-dark)' }}>
              {NAV_LINKS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => handleLink(item.id)}
                    initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ delay: 0.05 * idx, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="flex w-full items-baseline justify-between border-b py-5 text-left"
                    style={{ borderColor: 'var(--rule-dark)' }}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[12px] font-medium" style={{ color: 'var(--accent-dark)' }}>
                        0{idx + 1}
                      </span>
                      <span
                        className="text-4xl font-bold tracking-[-0.03em]"
                        style={{ color: isActive ? 'var(--accent-dark)' : 'var(--ink-dark)' }}
                      >
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight size={18} style={{ color: 'var(--muted-dark)' }} />
                  </motion.button>
                );
              })}
            </nav>

            <div className="space-y-4 pt-8">
              <p className="font-mono text-[11px] tracking-[0.1em] uppercase" style={{ color: 'var(--muted-dark)' }}>
                {PROFILE.university} · {PROFILE.graduation}
              </p>
              <div className="flex items-center justify-between gap-3">
                <a href={`mailto:${PROFILE.email}`} className="truncate text-lg font-semibold">
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyMobile}
                  aria-label="Copy email"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border"
                  style={{ borderColor: 'var(--rule-dark)', color: copiedMail ? 'var(--accent-dark)' : 'var(--ink-dark)' }}
                >
                  {copiedMail ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
              <div className="flex gap-6 text-sm font-medium" style={{ color: 'var(--muted-dark)' }}>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
