import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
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
  const [targetId, setTargetId] = useState<string>(activeId);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [copiedMail, setCopiedMail] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [pillVisible, setPillVisible] = useState(false);

  const dockRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prevIdRef = useRef<string>('');
  const copyTimer = useRef<number | null>(null);

  // Dual-edge GPU motion values driven by unscaled offsetLeft/offsetWidth (immune to parent scale)
  const pillLeft = useMotionValue(0);
  const pillRight = useMotionValue(0);
  const pillScaleY = useMotionValue(1);
  const pillWidth = useTransform([pillLeft, pillRight], ([l, r]: number[]) => Math.max(0, r - l));

  // Staggered spring-lagged ghost layers for a silky motion-blur comet trail behind the pill
  const t1Left = useSpring(pillLeft, { stiffness: 300, damping: 28, mass: 0.45 });
  const t1Right = useSpring(pillRight, { stiffness: 300, damping: 28, mass: 0.45 });
  const t1Width = useTransform([t1Left, t1Right], ([l, r]: number[]) => Math.max(0, r - l));

  const t2Left = useSpring(pillLeft, { stiffness: 195, damping: 25, mass: 0.65 });
  const t2Right = useSpring(pillRight, { stiffness: 195, damping: 25, mass: 0.65 });
  const t2Width = useTransform([t2Left, t2Right], ([l, r]: number[]) => Math.max(0, r - l));

  const t3Left = useSpring(pillLeft, { stiffness: 125, damping: 22, mass: 0.85 });
  const t3Right = useSpring(pillRight, { stiffness: 125, damping: 22, mass: 0.85 });
  const t3Width = useTransform([t3Left, t3Right], ([l, r]: number[]) => Math.max(0, r - l));

  // Trail fades in dynamically ONLY while moving, melting away cleanly at rest
  const leftVel = useVelocity(pillLeft);
  const rightVel = useVelocity(pillRight);
  const pillSpeed = useTransform([leftVel, rightVel], ([lv, rv]: number[]) =>
    Math.max(Math.abs(lv), Math.abs(rv)),
  );
  const smoothSpeed = useSpring(pillSpeed, { stiffness: 260, damping: 32 });
  const trail1Opacity = useTransform(smoothSpeed, [0, 60, 420], [0, 0.25, 0.62]);
  const trail2Opacity = useTransform(smoothSpeed, [0, 80, 480], [0, 0.2, 0.46]);
  const trail3Opacity = useTransform(smoothSpeed, [0, 100, 560], [0, 0.14, 0.34]);

  useEffect(() => {
    setTargetId(activeId);
  }, [activeId]);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 32,
    restDelta: 0.001,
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

  // Use offsetLeft/offsetWidth — immune to parent scale() transforms!
  const getTabBounds = useCallback((id: string) => {
    const btn = btnRefs.current[id];
    if (!btn) return null;
    return {
      left: btn.offsetLeft,
      right: btn.offsetLeft + btn.offsetWidth,
    };
  }, []);

  // Color-first → elastic stretch leading edge → snap trailing edge
  useLayoutEffect(() => {
    if (!targetId) {
      setPillVisible(false);
      prevIdRef.current = '';
      return;
    }

    const bounds = getTabBounds(targetId);
    if (!bounds) return;

    if (!prevIdRef.current || !pillVisible) {
      pillLeft.set(bounds.left);
      pillRight.set(bounds.right);
      t1Left.jump(bounds.left);
      t1Right.jump(bounds.right);
      t2Left.jump(bounds.left);
      t2Right.jump(bounds.right);
      t3Left.jump(bounds.left);
      t3Right.jump(bounds.right);
      pillScaleY.set(1);
      setPillVisible(true);
      prevIdRef.current = targetId;
      return;
    }

    if (prevIdRef.current === targetId) return;

    const goingRight = bounds.left >= pillLeft.get();
    prevIdRef.current = targetId;

    // Gentle spherical squash while stretching across tabs
    animate(pillScaleY, [1, 0.88, 1.03, 1], {
      duration: 0.46,
      times: [0, 0.34, 0.78, 1],
      ease: [0.22, 1, 0.36, 1],
    });

    // Brief beat so the rich solid color shift reads FIRST, then pill stretches & glides
    if (goingRight) {
      animate(pillRight, bounds.right, {
        duration: 0.28,
        delay: 0.045,
        ease: [0.22, 1, 0.36, 1],
      });
      animate(pillLeft, bounds.left, {
        duration: 0.4,
        delay: 0.13,
        ease: [0.16, 1, 0.3, 1],
      });
    } else {
      animate(pillLeft, bounds.left, {
        duration: 0.28,
        delay: 0.045,
        ease: [0.22, 1, 0.36, 1],
      });
      animate(pillRight, bounds.right, {
        duration: 0.4,
        delay: 0.13,
        ease: [0.16, 1, 0.3, 1],
      });
    }
  }, [targetId, getTabBounds, pillLeft, pillRight, pillScaleY, pillVisible, t1Left, t1Right, t2Left, t2Right, t3Left, t3Right]);

  // Keep pill mathematically centered on resize or webfont swap
  useEffect(() => {
    const sync = () => {
      if (!targetId) return;
      const b = getTabBounds(targetId);
      if (b) {
        pillLeft.set(b.left);
        pillRight.set(b.right);
        t1Left.jump(b.left);
        t1Right.jump(b.right);
        t2Left.jump(b.left);
        t2Right.jump(b.right);
        t3Left.jump(b.left);
        t3Right.jump(b.right);
      }
    };
    window.addEventListener('resize', sync);
    document.fonts?.ready?.then(sync);
    const nav = navRef.current;
    const ro = nav ? new ResizeObserver(sync) : null;
    if (nav && ro) ro.observe(nav);
    return () => {
      window.removeEventListener('resize', sync);
      ro?.disconnect();
    };
  }, [targetId, getTabBounds, pillLeft, pillRight]);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  const handleLink = (id: string) => {
    setMenuOpen(false);
    if (id !== 'top') setTargetId(id);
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

  const dockBg = onDark ? 'rgba(18, 18, 22, 0.56)' : 'rgba(255, 255, 255, 0.56)';
  const dockBorder = onDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(17, 17, 19, 0.13)';
  const dockInk = onDark ? 'var(--ink-dark)' : 'var(--ink)';
  const dockMuted = onDark ? '#B2B2BC' : '#43434A';
  const dockAccent = onDark ? 'var(--accent-dark)' : 'var(--accent)';
  const activeText = onDark ? 'var(--black)' : 'var(--pure)';
  const hoverPillBg = onDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(17, 17, 19, 0.06)';
  const spotlightColor = onDark
    ? 'rgba(224, 163, 174, 0.18)'
    : 'rgba(136, 31, 53, 0.08)';

  // Rich solid spherical oval capsule background with subtle 3D dome highlight
  const ovalBg = onDark
    ? 'linear-gradient(180deg, #EBC0C8 0%, #E0A3AE 52%, #C98290 100%)'
    : 'linear-gradient(180deg, #A32A43 0%, #881F35 55%, #6B1728 100%)';
  const ovalShadow = onDark
    ? '0 6px 18px -6px rgba(224, 163, 174, 0.45), 0 1px 1px rgba(255, 255, 255, 0.45) inset, 0 -1px 2px rgba(0, 0, 0, 0.22) inset'
    : '0 8px 20px -6px rgba(136, 31, 53, 0.5), 0 1px 1px rgba(255, 255, 255, 0.28) inset, 0 -2px 4px rgba(0, 0, 0, 0.22) inset';
  const trailColor = onDark ? '#E0A3AE' : '#881F35';

  const currentSectionLabel =
    NAV_LINKS.find((item) => item.id === targetId)?.label || PROFILE.fullName;

  return (
    <>
      <motion.header
        initial={{ y: -26, opacity: 0, filter: 'blur(14px)' }}
        animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 left-1/2 z-[220] w-fit max-w-[calc(100vw-20px)] -translate-x-1/2 sm:top-5"
      >
        <motion.div
          ref={dockRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
          animate={{
            scale: scrolled ? 0.975 : 1,
            y: scrolled ? 2 : 0,
          }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-full border transition-[background-color,border-color,box-shadow] duration-500"
          style={{
            backgroundColor: dockBg,
            borderColor: dockBorder,
            backdropFilter: 'blur(28px) saturate(190%)',
            WebkitBackdropFilter: 'blur(28px) saturate(190%)',
            boxShadow: onDark ? 'var(--shadow-dock-dark)' : 'var(--shadow-dock-light)',
          }}
        >
          {/* Mouse-tracking frosted spotlight sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spotlight.active ? 1 : 0,
              background: `radial-gradient(200px circle at ${spotlight.x}px ${spotlight.y}px, ${spotlightColor}, transparent 70%)`,
            }}
          />

          {/* Top machined specular highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-7 left-7 h-px"
            style={{
              background: onDark
                ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.34), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(255,255,255,1), transparent)',
            }}
          />

          <div className="relative z-10 flex items-center gap-2 p-[6px]">
            {/* Monogram Orb + Perfectly Centered Circular Progress Ring */}
            <button
              type="button"
              onClick={() => handleLink('top')}
              data-cursor="Top"
              aria-label="Back to top"
              className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
            >
              <svg
                viewBox="0 0 40 40"
                className="pointer-events-none absolute inset-0 h-10 w-10 -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="20"
                  cy="20"
                  r={RING_RADIUS}
                  fill="none"
                  stroke={onDark ? 'rgba(255,255,255,0.14)' : 'rgba(17,17,19,0.12)'}
                  strokeWidth="1.6"
                />
                <motion.circle
                  cx="20"
                  cy="20"
                  r={RING_RADIUS}
                  fill="none"
                  stroke={dockAccent}
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ pathLength: smoothProgress }}
                />
              </svg>

              <span
                className="flex h-[30px] w-[30px] items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-12"
                style={{
                  backgroundColor: onDark ? 'var(--ink-dark)' : 'var(--black)',
                  color: onDark ? 'var(--black)' : 'var(--pure)',
                }}
              >
                <span className="text-[11.5px] leading-none font-extrabold tracking-[-0.04em]">
                  {PROFILE.initials}
                  <span style={{ color: onDark ? 'var(--accent)' : 'var(--accent-dark)' }}>.</span>
                </span>
              </span>
            </button>

            {/* Desktop Nav — Bold, Clean, Number-Free, Rich Solid Spherical Oval Pill */}
            <nav
              ref={navRef}
              aria-label="Main navigation"
              onMouseLeave={() => setHoveredNav(null)}
              className="relative mx-0.5 hidden items-center gap-0.5 md:flex"
            >
              {/* Velocity-driven blurry motion trail behind the moving pill */}
              {pillVisible && (
                <>
                  <motion.span
                    aria-hidden="true"
                    style={{
                      x: t3Left,
                      width: t3Width,
                      opacity: trail3Opacity,
                      backgroundColor: trailColor,
                      filter: 'blur(16px)',
                    }}
                    className="pointer-events-none absolute top-0.5 bottom-0.5 left-0 rounded-full"
                  />
                  <motion.span
                    aria-hidden="true"
                    style={{
                      x: t2Left,
                      width: t2Width,
                      opacity: trail2Opacity,
                      backgroundColor: trailColor,
                      filter: 'blur(10px)',
                    }}
                    className="pointer-events-none absolute top-0.5 bottom-0.5 left-0 rounded-full"
                  />
                  <motion.span
                    aria-hidden="true"
                    style={{
                      x: t1Left,
                      width: t1Width,
                      opacity: trail1Opacity,
                      backgroundColor: trailColor,
                      filter: 'blur(5px)',
                    }}
                    className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full"
                  />
                </>
              )}

              {/* Solid rich spherical oval indicator */}
              <motion.span
                aria-hidden="true"
                style={{
                  x: pillLeft,
                  width: pillWidth,
                  scaleY: pillScaleY,
                  background: ovalBg,
                  boxShadow: ovalShadow,
                }}
                animate={{ opacity: pillVisible ? 1 : 0 }}
                transition={{ opacity: { duration: 0.18 } }}
                className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full"
              />

              {NAV_LINKS.map((item) => {
                const active = targetId === item.id;
                const hovered = hoveredNav === item.id;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      btnRefs.current[item.id] = el;
                    }}
                    type="button"
                    onClick={() => handleLink(item.id)}
                    onMouseEnter={() => setHoveredNav(item.id)}
                    className="relative rounded-full px-5 py-2.5 text-[14px] leading-none font-bold tracking-[-0.012em] whitespace-nowrap transition-colors duration-100"
                    style={{
                      color: active ? activeText : hovered ? dockInk : dockMuted,
                    }}
                  >
                    {hovered && !active && (
                      <motion.span
                        layoutId="dockHoverPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: hoverPillBg }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <span
              aria-hidden="true"
              className="hidden h-5 w-px md:block"
              style={{ backgroundColor: dockBorder }}
            />

            {/* Clean Contrast CTA */}
            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor="Mail"
              className="group hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-[13.5px] leading-none font-bold whitespace-nowrap transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:inline-flex"
              style={{
                backgroundColor: onDark ? 'var(--ink-dark)' : 'var(--black)',
                color: onDark ? 'var(--black)' : 'var(--pure)',
              }}
            >
              Say hi
              <ArrowUpRight
                size={13}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            {/* Mobile Active Label + Toggle */}
            <div className="flex min-w-0 items-center px-2 md:hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentSectionLabel}
                  initial={{ opacity: 0, y: 4, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -4, filter: 'blur(4px)' }}
                  transition={{ duration: 0.22 }}
                  className="truncate text-[14px] font-bold tracking-[-0.02em]"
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
                backgroundColor: hoverPillBg,
                borderColor: dockBorder,
                color: dockInk,
              }}
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </motion.div>
      </motion.header>

      {/* Mobile Fullscreen Blurred Drawer (number-free, bold, clean) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, filter: 'blur(16px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(16px)' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[210] flex flex-col justify-between overflow-y-auto px-7 pt-28 pb-12 backdrop-blur-2xl md:hidden"
            style={{ backgroundColor: 'rgba(15, 15, 17, 0.94)', color: 'var(--ink-dark)' }}
          >
            <nav aria-label="Mobile navigation" className="border-t" style={{ borderColor: 'var(--rule-dark)' }}>
              {NAV_LINKS.map((item, idx) => {
                const isActive = targetId === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => handleLink(item.id)}
                    initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ delay: 0.05 * idx, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="flex w-full items-center justify-between border-b py-5 text-left"
                    style={{ borderColor: 'var(--rule-dark)' }}
                  >
                    <span
                      className="text-4xl font-bold tracking-[-0.03em]"
                      style={{ color: isActive ? 'var(--accent-dark)' : 'var(--ink-dark)' }}
                    >
                      {item.label}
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
