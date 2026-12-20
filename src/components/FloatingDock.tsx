import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

interface FloatingDockProps {
  activeId: string;
  onDark: boolean;
  onNavigate: (id: string) => void;
}

export function FloatingDock({ activeId, onDark, onNavigate }: FloatingDockProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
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

  const dockBg = onDark ? 'rgba(20, 20, 23, 0.88)' : 'rgba(244, 244, 242, 0.9)';
  const dockBorder = onDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(17, 17, 19, 0.14)';
  const dockInk = onDark ? 'var(--ink-dark)' : 'var(--ink)';
  const dockMuted = onDark ? 'var(--muted-dark)' : 'var(--muted)';
  const dockAccent = onDark ? 'var(--accent-dark)' : 'var(--accent)';
  const activePillBg = onDark ? 'rgba(224, 163, 174, 0.14)' : 'rgba(17, 17, 19, 0.06)';

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0, filter: 'blur(10px)' }}
        animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-5 left-1/2 z-[220] w-fit max-w-[calc(100vw-24px)] -translate-x-1/2"
      >
        <div
          className="relative overflow-hidden rounded-full border backdrop-blur-2xl transition-all duration-500"
          style={{
            backgroundColor: dockBg,
            borderColor: dockBorder,
            boxShadow: onDark ? 'var(--shadow-dock-dark)' : 'var(--shadow-dock-light)',
            transform: scrolled ? 'scale(0.975)' : 'scale(1)',
          }}
        >
          <div className="flex items-center gap-1.5 px-2 py-1.5 sm:gap-2">
            {/* Sculpted Circular Monogram */}
            <button
              type="button"
              onClick={() => handleLink('top')}
              data-cursor="Top"
              aria-label="Back to top"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full transition-transform duration-300 hover:scale-105 hover:-rotate-12"
              style={{
                backgroundColor: onDark ? 'var(--ink-dark)' : 'var(--black)',
                color: onDark ? 'var(--black)' : 'var(--pure)',
              }}
            >
              <span className="text-[13px] font-extrabold tracking-[-0.04em]">
                {PROFILE.initials}
                <span style={{ color: onDark ? 'var(--accent)' : 'var(--accent-dark)' }}>.</span>
              </span>
            </button>

            {/* Desktop Magnetic Sliding Nav */}
            <nav aria-label="Main navigation" className="mx-1 hidden items-center gap-0.5 md:flex">
              {NAV_LINKS.map((item) => {
                const active = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLink(item.id)}
                    className="relative rounded-full px-4 py-2 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-200"
                    style={{ color: active ? dockInk : dockMuted }}
                  >
                    {active && (
                      <motion.span
                        layoutId="dockSlidePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: activePillBg }}
                      />
                    )}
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

            {/* Direct CTA inside dock */}
            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor="Mail"
              className="hidden items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 hover:opacity-90 sm:inline-flex"
              style={{
                backgroundColor: dockAccent,
                color: onDark ? 'var(--black)' : 'var(--pure)',
              }}
            >
              Say hi
              <ArrowUpRight size={13} />
            </a>

            {/* Mobile Name + Menu Trigger */}
            <span className="px-2 text-[13.5px] font-bold tracking-[-0.02em] md:hidden" style={{ color: dockInk }}>
              {PROFILE.fullName}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="grid h-9 w-9 place-items-center rounded-full md:hidden"
              style={{
                backgroundColor: activePillBg,
                color: dockInk,
              }}
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>

          {/* Embedded hairline reading progress */}
          <div className="pointer-events-none absolute right-5 bottom-0 left-5 h-[2px] overflow-hidden">
            <motion.div
              className="h-full origin-left"
              style={{ scaleX: smoothProgress, backgroundColor: dockAccent, opacity: 0.85 }}
            />
          </div>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Blurred Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, filter: 'blur(14px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(14px)' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[210] flex flex-col justify-between overflow-y-auto px-7 pt-28 pb-12 backdrop-blur-2xl md:hidden"
            style={{ backgroundColor: 'rgba(15, 15, 17, 0.94)', color: 'var(--ink-dark)' }}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_LINKS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => handleLink(item.id)}
                  initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.05 * idx, duration: 0.4 }}
                  className="flex items-baseline gap-4 border-b py-5 text-left text-4xl font-bold tracking-[-0.03em]"
                  style={{ borderColor: 'var(--rule-dark)' }}
                >
                  <span className="font-mono text-[12px] font-medium" style={{ color: 'var(--accent-dark)' }}>
                    0{idx + 1}
                  </span>
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <div className="space-y-3">
              <a href={`mailto:${PROFILE.email}`} className="block text-lg font-semibold">
                {PROFILE.email}
              </a>
              <div className="flex gap-6 text-sm" style={{ color: 'var(--muted-dark)' }}>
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
