import { useCallback, useEffect, useRef, useState } from 'react';
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import Lenis from 'lenis';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { EXPLORING, NAV_LINKS, PROFILE, RETAIL_PULSE, SKILLS, TIMELINE } from './data/portfolio';
import { BlurReveal } from './components/BlurReveal';
import { CustomCursor } from './components/CustomCursor';
import { FloatingDock } from './components/FloatingDock';
import { RetailPulseModal } from './components/RetailPulseModal';
import { ScrubAbout } from './components/ScrubAbout';

export function App() {
  const [activeId, setActiveId] = useState('');
  const [dockDark, setDockDark] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const copyTimer = useRef<number | null>(null);

  // Subtle scroll-velocity kinetic blur on display titles
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 42, stiffness: 300 });
  const kineticBlur = useTransform(smoothVelocity, (v) => {
    const px = Math.min(Math.abs(v) / 680, 3.0);
    return `blur(${px.toFixed(2)}px)`;
  });

  // Lenis buttery smooth scrolling
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock background scroll while modal popup is open
  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = 'hidden';
      lenisRef.current?.stop();
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalOpen]);

  // Track active section + auto-switch floating dock light/dark frosted glass
  useEffect(() => {
    const onScroll = () => {
      const bands = Array.from(document.querySelectorAll<HTMLElement>('[data-band]'));
      for (const el of bands) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 48 && rect.bottom > 48) {
          const b = el.dataset.band;
          setDockDark(b === 'black' || b === 'graphite');
          break;
        }
      }
      if (window.scrollY < 180) setActiveId('');
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const els = NAV_LINKS.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
        });
      },
      { rootMargin: '-32% 0px -54% 0px', threshold: 0 },
    );
    els.forEach((el) => navObs.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      navObs.disconnect();
    };
  }, []);

  const handleNavigate = useCallback((id: string) => {
    if (id === 'top') {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.1 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -40, duration: 1.15 });
    else target.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleCopy = useCallback(async () => {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
        ok = true;
      } else {
        const ta = document.createElement('textarea');
        ta.value = PROFILE.email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch {
      ok = false;
    }
    if (ok) {
      setCopied(true);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2400);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen" style={{ backgroundColor: 'var(--white)', color: 'var(--ink)' }}>
        <div className="subtle-grain" aria-hidden="true" />
        <CustomCursor />

        {/* Rich Floating Glass Dock Navbar */}
        <FloatingDock activeId={activeId} onDark={dockDark} onNavigate={handleNavigate} />

        {/* In-Page RetailPulse Detail Popup Modal */}
        <RetailPulseModal open={modalOpen} onClose={() => setModalOpen(false)} />

        <main>
          {/* ================================================================
              BAND 1 — OFF-WHITE (#FAFAFA) · Pure, Spacious Personal Hero
              ================================================================ */}
          <section
            data-band="white"
            className="flex min-h-[100svh] w-full flex-col justify-center pt-28 pb-20 md:pt-32 md:pb-24"
            style={{ backgroundColor: 'var(--white)' }}
          >
            <div className="wrap flex flex-col items-center text-center">
              <motion.p
                initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="text-[15px] font-semibold"
                style={{ color: 'var(--accent)' }}
              >
                Hey, I&rsquo;m {PROFILE.fullName}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20, filter: 'blur(14px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[980px] text-center"
              >
                <motion.h1
                  style={{ filter: kineticBlur }}
                  className="mt-5 text-center text-[clamp(2.15rem,6.4vw,5.4rem)] leading-[1.08] font-extrabold tracking-[-0.04em] sm:leading-[1.06]"
                >
                  <span className="block sm:whitespace-nowrap">
                    Building with{' '}
                    <span className="font-editorial-italic font-normal" style={{ color: 'var(--accent)' }}>
                      Python,
                    </span>
                  </span>
                  <span className="block sm:whitespace-nowrap">
                    data &amp; backend.
                  </span>
                </motion.h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="mt-7 max-w-[600px] text-center text-[clamp(16px,1.4vw,18px)] leading-[1.7]"
                style={{ color: 'var(--muted)' }}
              >
                3rd-year student at{' '}
                <strong className="font-semibold" style={{ color: 'var(--ink)' }}>
                  {PROFILE.university}
                </strong>{' '}
                in {PROFILE.location}, graduating in {PROFILE.graduation}. Turning raw datasets
                into clear visuals, clean pipelines, and dependable APIs.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 flex w-full max-w-[340px] flex-col items-stretch justify-center gap-3 sm:mt-11 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              >
                <button
                  type="button"
                  onClick={() => handleNavigate('project')}
                  data-cursor="Explore"
                  className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[14.5px] font-semibold transition-colors hover:!bg-[#881F35]"
                  style={{ backgroundColor: 'var(--black)', color: 'var(--pure)' }}
                >
                  View RetailPulse ↓
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  data-cursor={copied ? 'Copied!' : 'Copy'}
                  className="inline-flex max-w-full items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-[13.5px] font-semibold transition-colors hover:border-[#881F35] hover:text-[#881F35] sm:px-6 sm:text-[14.5px]"
                  style={{
                    backgroundColor: 'var(--pure)',
                    borderColor: copied ? 'var(--accent)' : 'var(--rule-light)',
                    color: copied ? 'var(--accent)' : 'var(--ink)',
                  }}
                >
                  <span className="truncate">{copied ? 'Email copied' : PROFILE.email}</span>
                  {copied ? <Check size={14} className="shrink-0" /> : <Copy size={13} className="shrink-0" />}
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.36 }}
                className="mt-12 flex flex-wrap items-center justify-center gap-6 text-[13.5px] font-medium"
                style={{ color: 'var(--muted)' }}
              >
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="GitHub"
                  className="soft-link"
                  style={{ color: 'var(--ink)' }}
                >
                  GitHub ↗
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="LinkedIn"
                  className="soft-link"
                  style={{ color: 'var(--ink)' }}
                >
                  LinkedIn ↗
                </a>
                <span aria-hidden="true">·</span>
                <span>Class of {PROFILE.graduation}</span>
              </motion.div>
            </div>
          </section>

          {/* ================================================================
              BAND 2 — SOFT GREY (#F0F0EE) · Scroll-Scrubbed About & Story
              ================================================================ */}
          <section
            id="about"
            data-band="grey"
            className="w-full py-20 md:py-36"
            style={{ backgroundColor: 'var(--grey)' }}
          >
            <div className="wrap">
              <BlurReveal>
                <p className="font-mono text-[12px] font-medium" style={{ color: 'var(--accent)' }}>
                  01 — About
                </p>
              </BlurReveal>

              <div className="mt-6 md:mt-8">
                <ScrubAbout />
              </div>

              <div
                className="mt-14 grid grid-cols-1 gap-9 border-t pt-10 md:mt-20 md:grid-cols-3 md:gap-12 md:pt-14"
                style={{ borderColor: 'var(--rule-light)' }}
              >
                {TIMELINE.map((item, i) => (
                  <BlurReveal key={item.title} delay={i * 0.08}>
                    <p className="font-mono text-[12px] font-medium" style={{ color: 'var(--accent)' }}>
                      {item.when}
                    </p>
                    <h3 className="mt-2.5 text-[20px] font-bold tracking-[-0.02em]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.68]" style={{ color: 'var(--muted)' }}>
                      {item.detail}
                    </p>
                  </BlurReveal>
                ))}
              </div>
            </div>
          </section>

          {/* ================================================================
              BAND 3 — OBSIDIAN BLACK (#0F0F11) · Compact Project → Popup Modal
              ================================================================ */}
          <section
            id="project"
            data-band="black"
            className="w-full py-20 md:py-36"
            style={{ backgroundColor: 'var(--black)', color: 'var(--ink-dark)' }}
          >
            <div className="wrap">
              <BlurReveal className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-4">
                <p className="font-mono text-[12px] font-medium" style={{ color: 'var(--accent-dark)' }}>
                  02 — Project
                </p>
                <span className="font-mono text-[11.5px]" style={{ color: 'var(--muted-dark)' }}>
                  Tap to open full details
                </span>
              </BlurReveal>

              {/* Compact Clickable Project Card — opens in-page popup modal */}
              <BlurReveal delay={0.08} className="mt-8 md:mt-10">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  data-cursor="View"
                  className="group flex w-full flex-col justify-between gap-7 rounded-[20px] border p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#E0A3AE]/60 md:flex-row md:items-center md:gap-8 md:p-12"
                  style={{
                    backgroundColor: 'var(--panel)',
                    borderColor: 'var(--rule-dark)',
                  }}
                >
                  <div className="max-w-[640px]">
                    <p className="font-mono text-[11.5px]" style={{ color: 'var(--accent-dark)' }}>
                      In progress · 2026
                    </p>
                    <h2 className="mt-3 text-[clamp(2rem,4.4vw,3.3rem)] leading-[1.06] font-extrabold tracking-[-0.035em] transition-colors group-hover:text-[#E0A3AE]">
                      {RETAIL_PULSE.title}
                    </h2>
                    <p
                      className="font-editorial-italic mt-2 text-[clamp(1.2rem,2vw,1.5rem)]"
                      style={{ color: '#D4D4DC' }}
                    >
                      {RETAIL_PULSE.subtitle}
                    </p>
                  </div>

                  <span
                    className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-semibold transition-colors group-hover:!bg-[#E0A3AE] group-hover:!text-[#0F0F11] sm:w-auto"
                    style={{
                      backgroundColor: 'var(--ink-dark)',
                      color: 'var(--black)',
                    }}
                  >
                    View details
                    <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              </BlurReveal>
            </div>
          </section>

          {/* ================================================================
              BAND 4 — PURE WHITE (#FFFFFF) · Breathable Skills Section
              ================================================================ */}
          <section
            id="skills"
            data-band="pure"
            className="w-full py-20 md:py-36"
            style={{ backgroundColor: 'var(--pure)' }}
          >
            <div className="wrap">
              <BlurReveal>
                <p className="font-mono text-[12px] font-medium" style={{ color: 'var(--accent)' }}>
                  03 — Skills &amp; Tools
                </p>
                <motion.h2
                  style={{ filter: kineticBlur }}
                  className="mt-4 max-w-[620px] text-[clamp(1.9rem,4.2vw,3.25rem)] leading-[1.12] font-extrabold tracking-[-0.032em] md:leading-[1.1]"
                >
                  What I actually{' '}
                  <span className="font-editorial-italic font-normal" style={{ color: 'var(--accent)' }}>
                    work with.
                  </span>
                </motion.h2>
              </BlurReveal>

              <div
                className="mt-12 grid grid-cols-1 gap-10 border-t pt-10 md:mt-16 md:grid-cols-3 md:gap-12 md:pt-14"
                style={{ borderColor: 'var(--rule-light)' }}
              >
                {SKILLS.map((group, i) => (
                  <BlurReveal key={group.id} delay={i * 0.08}>
                    <h3 className="text-[22px] font-bold tracking-[-0.02em]">
                      {group.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-[1.72]" style={{ color: 'var(--muted)' }}>
                      {group.summary}
                    </p>
                    <p
                      className="mt-6 font-mono text-[13px] font-medium leading-[1.85]"
                      style={{ color: 'var(--ink)' }}
                    >
                      {group.tools.join(' · ')}
                    </p>
                  </BlurReveal>
                ))}
              </div>
            </div>
          </section>

          {/* ================================================================
              BAND 5 — DEEP CHARCOAL GREY (#1E1E21) · Currently Learning
              ================================================================ */}
          <section
            data-band="graphite"
            className="w-full py-20 md:py-36"
            style={{ backgroundColor: 'var(--graphite)', color: 'var(--ink-dark)' }}
          >
            <div className="wrap">
              <BlurReveal className="max-w-[680px]">
                <p className="font-mono text-[12px] font-medium" style={{ color: 'var(--accent-dark)' }}>
                  Currently learning
                </p>
                <motion.h2
                  style={{ filter: kineticBlur }}
                  className="mt-4 text-[clamp(1.9rem,4.2vw,3.25rem)] leading-[1.12] font-extrabold tracking-[-0.032em] md:leading-[1.1]"
                >
                  What&rsquo;s on my desk{' '}
                  <span className="font-editorial-italic font-normal" style={{ color: 'var(--accent-dark)' }}>
                    right now.
                  </span>
                </motion.h2>
              </BlurReveal>

              <div
                className="mt-12 grid grid-cols-1 gap-9 border-t pt-10 md:mt-16 md:grid-cols-3 md:gap-12 md:pt-14"
                style={{ borderColor: 'var(--rule-dark)' }}
              >
                {EXPLORING.map((item, i) => (
                  <BlurReveal key={item.title} delay={i * 0.08}>
                    <h3 className="text-[20px] font-semibold tracking-[-0.015em]">
                      {item.title}
                    </h3>
                    <p className="mt-3.5 text-[15px] leading-[1.72]" style={{ color: 'var(--muted-dark)' }}>
                      {item.note}
                    </p>
                  </BlurReveal>
                ))}
              </div>
            </div>
          </section>

          {/* ================================================================
              BAND 6 — SOFT GREY (#F0F0EE) · Warm Closing Contact
              ================================================================ */}
          <section
            id="contact"
            data-band="grey"
            className="w-full py-20 md:py-36"
            style={{ backgroundColor: 'var(--grey)' }}
          >
            <div className="wrap">
              <BlurReveal>
                <p className="font-mono text-[12px] font-medium" style={{ color: 'var(--accent)' }}>
                  04 — Contact
                </p>
                <motion.h2
                  style={{ filter: kineticBlur }}
                  className="mt-4 max-w-[700px] text-[clamp(2rem,5vw,4.1rem)] leading-[1.08] font-extrabold tracking-[-0.035em] md:leading-[1.06]"
                >
                  Let&rsquo;s build something{' '}
                  <span className="font-editorial-italic font-normal" style={{ color: 'var(--accent)' }}>
                    useful together.
                  </span>
                </motion.h2>
                <p className="mt-5 max-w-[540px] text-[15.5px] leading-[1.7] md:mt-6 md:text-[16.5px]" style={{ color: 'var(--muted)' }}>
                  Always happy to chat about internships, Python &amp; backend collaborations, data
                  projects, or anything you&rsquo;re building.
                </p>

                <button
                  type="button"
                  onClick={handleCopy}
                  data-cursor={copied ? 'Copied!' : 'Copy'}
                  className="mt-10 block max-w-full text-left text-[clamp(1.2rem,3.6vw,2.75rem)] font-bold tracking-[-0.03em] break-all transition-colors hover:text-[#881F35] sm:break-normal md:mt-12"
                >
                  {PROFILE.email}
                </button>
                <p
                  className="mt-2 font-mono text-[12px]"
                  style={{ color: copied ? 'var(--accent)' : 'var(--muted)' }}
                  aria-live="polite"
                >
                  {copied ? 'Copied to clipboard ✓' : 'Tap email to copy'}
                </p>

                <div className="mt-9 flex w-full flex-col items-stretch gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    data-cursor="Mail"
                    className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-semibold transition-colors hover:!bg-[#881F35]"
                    style={{ backgroundColor: 'var(--black)', color: 'var(--pure)' }}
                  >
                    Send an email →
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="GitHub"
                    className="inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-[14px] font-semibold transition-colors hover:border-[#881F35] hover:text-[#881F35]"
                    style={{ backgroundColor: 'var(--pure)', borderColor: 'var(--rule-light)' }}
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="LinkedIn"
                    className="inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-[14px] font-semibold transition-colors hover:border-[#881F35] hover:text-[#881F35]"
                    style={{ backgroundColor: 'var(--pure)', borderColor: 'var(--rule-light)' }}
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </BlurReveal>
            </div>
          </section>
        </main>

        {/* Solid Obsidian Footer */}
        <footer data-band="black" style={{ backgroundColor: 'var(--black)', color: 'var(--ink-dark)' }}>
          <div className="wrap flex flex-col items-start justify-between gap-3 py-8 text-[13px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <span style={{ color: 'var(--muted-dark)' }}>
              © 2026 {PROFILE.fullName} · {PROFILE.university}
            </span>
            <span style={{ color: 'var(--muted-dark)' }}>
              {PROFILE.location} · Class of {PROFILE.graduation}
            </span>
            <button
              type="button"
              onClick={() => handleNavigate('top')}
              data-cursor="Top"
              className="soft-link soft-link--dark font-medium"
              style={{ color: 'var(--ink-dark)' }}
            >
              Back to top ↑
            </button>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
