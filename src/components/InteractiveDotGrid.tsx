import { useEffect, useRef } from 'react';

interface Dot {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseAlpha: number;
}

const SPACING = 28;
const REPULSE_RADIUS = 150;
const MAX_PUSH = 22;
const SPRING = 0.085;
const DAMPING = 0.78;

export function InteractiveDotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let rafId: number | null = null;

    const pointer = { x: -9999, y: -9999, active: false };

    const buildGrid = () => {
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) / 2;
      const offsetY = (height - (rows - 1) * SPACING) / 2;

      const cx = width * 0.5;
      const cy = height * 0.48;
      const rx = Math.max(width * 0.5, 1);
      const ry = Math.max(height * 0.48, 1);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = offsetX + c * SPACING;
          const oy = offsetY + r * SPACING;
          // Elliptical edge fade matching the original subtle hero mask
          const dx = (ox - cx) / rx;
          const dy = (oy - cy) / ry;
          const normDist = Math.sqrt(dx * dx + dy * dy);
          if (normDist >= 1.02) continue;
          const fade = Math.max(0, 1 - Math.pow(normDist / 1.02, 2.2));
          const baseAlpha = 0.24 * fade;
          if (baseAlpha < 0.012) continue;
          dots.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0, baseAlpha });
        }
      }
    };

    const drawFrame = (): boolean => {
      ctx.clearRect(0, 0, width, height);
      let stillMoving = false;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let targetX = d.ox;
        let targetY = d.oy;
        let influence = 0;

        if (!reducedMotion && pointer.active) {
          const dx = d.ox - pointer.x;
          const dy = d.oy - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < REPULSE_RADIUS * REPULSE_RADIUS && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / REPULSE_RADIUS;
            const eased = falloff * falloff;
            const push = eased * MAX_PUSH;
            targetX = d.ox + (dx / dist) * push;
            targetY = d.oy + (dy / dist) * push;
            influence = eased;
          }
        }

        if (!reducedMotion) {
          d.vx = (d.vx + (targetX - d.x) * SPRING) * DAMPING;
          d.vy = (d.vy + (targetY - d.y) * SPRING) * DAMPING;
          d.x += d.vx;
          d.y += d.vy;

          if (
            Math.abs(targetX - d.x) > 0.04 ||
            Math.abs(targetY - d.y) > 0.04 ||
            Math.abs(d.vx) > 0.04 ||
            Math.abs(d.vy) > 0.04
          ) {
            stillMoving = true;
          } else {
            d.x = targetX;
            d.y = targetY;
            d.vx = 0;
            d.vy = 0;
          }
        }

        const radius = 1.65 + influence * 0.65;
        if (influence > 0.08) {
          // Delicate whisper of wine tint strictly near cursor repulsion
          const alpha = Math.min(d.baseAlpha + influence * 0.28, 0.55);
          ctx.fillStyle = `rgba(136, 31, 53, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(17, 17, 19, ${d.baseAlpha.toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      return stillMoving;
    };

    const startLoop = () => {
      if (rafId !== null) return;
      const tick = () => {
        const keepGoing = drawFrame();
        if (keepGoing) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const rect = parent.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (inside) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
        startLoop();
      } else if (pointer.active) {
        pointer.active = false;
        startLoop();
      }
    };

    const handleLeave = () => {
      if (pointer.active) {
        pointer.active = false;
        startLoop();
      }
    };

    const handleResize = () => {
      buildGrid();
      drawFrame();
    };

    buildGrid();
    drawFrame();

    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(parent);

    if (!reducedMotion) {
      window.addEventListener('pointermove', handleMove, { passive: true });
      document.addEventListener('pointerleave', handleLeave);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
