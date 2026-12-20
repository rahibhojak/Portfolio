import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor({ alwaysDark = false }: { alwaysDark?: boolean }) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [onDark, setOnDark] = useState(alwaysDark);
  const [pressed, setPressed] = useState(false);
  const [label, setLabel] = useState('');

  const lastPos = useRef({ x: -100, y: -100, active: false });
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 950, damping: 46, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 950, damping: 46, mass: 0.2 });
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduced.matches) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-on');

    const syncFromElement = (el: Element | null) => {
      const band = el?.closest<HTMLElement>('[data-band]')?.dataset.band;
      setOnDark(alwaysDark || band === 'black' || band === 'graphite');

      const labeled = el?.closest<HTMLElement>('[data-cursor]');
      const interactive = el?.closest('a, button, [role="tab"]');

      if (labeled && labeled.isConnected) {
        setLabel(labeled.dataset.cursor || '');
        setHovering(true);
      } else if (interactive && interactive.isConnected) {
        setLabel('');
        setHovering(true);
      } else {
        setLabel('');
        setHovering(false);
      }
    };

    const recheckAtLastPos = () => {
      if (!lastPos.current.active) {
        setLabel('');
        setHovering(false);
        return;
      }
      const el = document.elementFromPoint(lastPos.current.x, lastPos.current.y);
      syncFromElement(el);
    };

    let clearTimer: number | null = null;
    const scheduleRecheck = () => {
      if (clearTimer) window.clearTimeout(clearTimer);
      clearTimer = window.setTimeout(recheckAtLastPos, 90);
      recheckAtLastPos();
    };

    const handleMove = (e: MouseEvent) => {
      lastPos.current = { x: e.clientX, y: e.clientY, active: true };
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      syncFromElement(e.target as Element | null);
    };

    const handleLeave = () => {
      lastPos.current.active = false;
      setVisible(false);
      setLabel('');
      setHovering(false);
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => {
      setPressed(false);
      scheduleRecheck();
    };
    const handleClick = () => {
      // Immediately clear stale labels when modals/drawers unmount under pointer
      setLabel('');
      setHovering(false);
      scheduleRecheck();
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLabel('');
        setHovering(false);
        scheduleRecheck();
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('scroll', recheckAtLastPos, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('click', handleClick);
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      if (clearTimer) window.clearTimeout(clearTimer);
      document.documentElement.classList.remove('custom-cursor-on');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('scroll', recheckAtLastPos);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [alwaysDark, mouseX, mouseY]);

  if (!enabled) return null;

  const isPill = label.length > 0;
  const accentBg = onDark ? 'var(--accent-dark)' : 'var(--accent)';
  const pillText = onDark ? 'var(--black)' : 'var(--pure)';

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[500] h-2 w-2 rounded-full"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: accentBg,
        }}
        animate={{ opacity: visible && !isPill ? 1 : 0, scale: pressed ? 0.65 : 1 }}
        transition={{ duration: 0.14 }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[499] flex items-center justify-center rounded-full border backdrop-blur-[2px]"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isPill ? 84 : hovering ? 48 : 32,
          height: isPill ? 32 : hovering ? 48 : 32,
          scale: pressed ? 0.85 : 1,
          borderColor: isPill
            ? 'transparent'
            : onDark
              ? 'rgba(224, 163, 174, 0.65)'
              : 'rgba(136, 31, 53, 0.5)',
          backgroundColor: isPill
            ? accentBg
            : hovering
              ? onDark
                ? 'var(--accent-dark-soft)'
                : 'var(--accent-soft)'
              : 'rgba(0,0,0,0)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28, mass: 0.45 }}
      >
        <motion.span
          className="font-mono text-[10.5px] font-medium whitespace-nowrap"
          style={{ color: pillText }}
          animate={{ opacity: isPill ? 1 : 0, scale: isPill ? 1 : 0.75 }}
          transition={{ duration: 0.14 }}
        >
          {label}
        </motion.span>
      </motion.div>
    </>
  );
}
