import { useCallback, useEffect, useRef, useState } from 'react';
import { EXPLORING, NAV_LINKS, PROFILE, SKILLS, TIMELINE } from './data/portfolio';
import { HeroEditor } from './components/HeroEditor';
import { RetailPulsePlate } from './components/RetailPulsePlate';

type BandTone = 'white' | 'pure' | 'grey' | 'black' | 'graphite';

const HEADER_THEME: Record<BandTone, { bg: string; border: string; ink: string; muted: string; accent: string }> = {
  white: {
    bg: 'rgba(250, 250, 250, 0.9)',
    border: 'var(--rule-light)',
    ink: 'var(--ink)',
    muted: 'var(--muted)',
    accent: 'var(--accent)',
  },
  pure: {
    bg: 'rgba(255, 255, 255, 0.9)',
    border: 'var(--rule-light)',
    ink: 'var(--ink)',
    muted: 'var(--muted)',
    accent: 'var(--accent)',
  },
  grey: {
    bg: 'rgba(240, 240, 238, 0.9)',
    border: 'var(--rule-light)',
    ink: 'var(--ink)',
    muted: 'var(--muted)',
    accent: 'var(--accent)',
  },
  black: {
    bg: 'rgba(15, 15, 17, 0.9)',
    border: 'var(--rule-dark)',
    ink: 'var(--ink-dark)',
    muted: 'var(--muted-dark)',
    accent: 'var(--accent-dark)',
  },
  graphite: {
    bg: 'rgba(30, 30, 33, 0.9)',
    border: 'var(--rule-dark)',
    ink: 'var(--ink-dark)',
    muted: 'var(--muted-dark)',
    accent: 'var(--accent-dark)',
  },
};

export function App() {
  const [bandTone, setBandTone] = useState<BandTone>('white');
  const [activeId, setActiveId] = useState('');
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const bands = Array.from(document.querySelectorAll<HTMLElement>('[data-band]'));
      let current: BandTone = 'white';
      for (const el of bands) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 68 && rect.bottom > 68) {
          current = (el.dataset.band as BandTone) || 'white';
          break;
        }
      }
      setBandTone(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = NAV_LINKS.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
        });
      },
      { rootMargin: '-28% 0px -56% 0px', threshold: 0 },
    );
    els.forEach((el) => navObs.observe(el));

    const reveals = document.querySelectorAll('.reveal-item');
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-shown');
            obs.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
    );
    reveals.forEach((el) => revObs.observe(el));

    return () => {
      navObs.disconnect();
      revObs.disconnect();
    };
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

  const header = HEADER_THEME[bandTone];

  return (
    <div id="top" className="min-h-screen" style={{ backgroundColor: 'var(--white)', color: 'var(--ink)' }}>
      {/* Clean Adaptive Top Navbar */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300"
        style={{ backgroundColor: header.bg, borderColor: header.border }}
      >
        <div className="wrap flex h-[66px] items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5" style={{ color: header.ink }}>
            <span className="text-[17px] font-extrabold tracking-[-0.03em]">
              {PROFILE.firstName}{' '}
              <span className="font-editorial-italic text-[19px]" style={{ color: header.accent }}>
                {PROFILE.lastName}
              </span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-[14px] font-medium transition-colors"
                  style={{ color: active ? header.ink : header.muted }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href={`mailto:${PROFILE.email}`}
            className="text-[13.5px] font-semibold transition-colors"
            style={{ color: header.accent }}
          >
            Say hello →
          </a>
        </div>
      </header>

      <main>
        {/* ================================================================
            BAND 1 — OFF-WHITE (#FAFAFA) · Personal Developer Hero
            ================================================================ */}
        <section data-band="white" className="w-full py-20 md:py-28" style={{ backgroundColor: 'var(--white)' }}>
          <div className="wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-[14.5px] font-semibold" style={{ color: 'var(--accent)' }}>
                Hey, I&rsquo;m {PROFILE.firstName}.
              </p>

              <h1 className="mt-4 text-[clamp(2.8rem,5.6vw,4.5rem)] leading-[1.06] font-extrabold tracking-[-0.038em]">
                I build with{' '}
                <span className="font-editorial-italic font-normal" style={{ color: 'var(--accent)' }}>
                  Python,
                </span>{' '}
                data, and backend code.
              </h1>

              <p className="mt-6 max-w-[46ch] text-[16.5px] leading-[1.68]" style={{ color: 'var(--muted)' }}>
                I&rsquo;m a 3rd-year student at{' '}
                <strong className="font-semibold" style={{ color: 'var(--ink)' }}>
                  {PROFILE.university}
                </strong>{' '}
                (graduating {PROFILE.graduation}) in {PROFILE.location}. I enjoy turning messy data
                into clean pipelines, clear visuals, and dependable APIs.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#project"
                  className="inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-[14.5px] font-semibold transition-colors hover:!bg-[#881F35]"
                  style={{ backgroundColor: 'var(--black)', color: 'var(--pure)' }}
                >
                  See RetailPulse ↓
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-[10px] border px-5 py-3 text-[14.5px] font-semibold transition-colors hover:border-[#881F35] hover:text-[#881F35]"
                  style={{
                    backgroundColor: 'var(--pure)',
                    borderColor: copied ? 'var(--accent)' : 'var(--rule-light)',
                    color: copied ? 'var(--accent)' : 'var(--ink)',
                  }}
                >
                  {copied ? 'Email copied ✓' : 'Copy email'}
                </button>
              </div>

              <div className="mt-8 flex items-center gap-6 text-[14px] font-medium">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="soft-link">
                  GitHub ↗
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="soft-link">
                  LinkedIn ↗
                </a>
                <span style={{ color: 'var(--muted)' }}>Class of {PROFILE.graduation}</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroEditor />
            </div>
          </div>
        </section>

        {/* ================================================================
            BAND 2 — ARCHITECTURAL SOFT GREY (#F0F0EE) · About & Story
            ================================================================ */}
        <section
          id="about"
          data-band="grey"
          className="w-full py-24 md:py-28"
          style={{ backgroundColor: 'var(--grey)' }}
        >
          <div className="wrap reveal-item grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-[12px] font-medium" style={{ color: 'var(--accent)' }}>
                About me
              </p>
              <h2 className="mt-3 text-[clamp(2rem,3.8vw,2.9rem)] leading-[1.14] font-bold tracking-[-0.03em]">
                Curious about how things work{' '}
                <span className="font-editorial-italic font-normal" style={{ color: 'var(--accent)' }}>
                  behind the screen.
                </span>
              </h2>
              <p className="mt-6 text-[15.5px] leading-[1.72]" style={{ color: 'var(--muted)' }}>
                I like working with data and server-side logic—cleaning tables in Pandas and NumPy,
                plotting insights with Matplotlib, and exposing clean data through FastAPI and
                PostgreSQL. I also know HTML, CSS, and basic JavaScript so I can bring my projects
                onto the web cleanly.
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.72]" style={{ color: 'var(--muted)' }}>
                Right now I&rsquo;m spending most of my time building{' '}
                <strong className="font-semibold" style={{ color: 'var(--ink)' }}>
                  RetailPulse
                </strong>{' '}
                and learning{' '}
                <strong className="font-semibold" style={{ color: 'var(--ink)' }}>
                  Django
                </strong>{' '}
                step by step to get stronger at backend engineering.
              </p>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6 lg:pl-8">
              {TIMELINE.map((item, idx) => (
                <div
                  key={item.title}
                  className={`py-6 ${idx > 0 ? 'border-t' : 'pt-0'}`}
                  style={{ borderColor: 'var(--rule-light)' }}
                >
                  <p className="font-mono text-[12px] font-medium" style={{ color: 'var(--accent)' }}>
                    {item.when}
                  </p>
                  <h3 className="mt-1.5 text-[20px] font-bold tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6]" style={{ color: 'var(--muted)' }}>
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            BAND 3 — DEEP OBSIDIAN BLACK (#0F0F11) · RetailPulse Showcase
            ================================================================ */}
        <RetailPulsePlate />

        {/* ================================================================
            BAND 4 — PURE CRISP WHITE (#FFFFFF) · What I Work With
            ================================================================ */}
        <section
          id="skills"
          data-band="pure"
          className="w-full py-24 md:py-28"
          style={{ backgroundColor: 'var(--pure)' }}
        >
          <div className="wrap reveal-item">
            <p className="font-mono text-[12px] font-medium" style={{ color: 'var(--accent)' }}>
              Skills &amp; tools
            </p>
            <h2 className="mt-3 max-w-[18ch] text-[clamp(2rem,3.8vw,2.9rem)] leading-[1.12] font-bold tracking-[-0.03em]">
              What I actually{' '}
              <span className="font-editorial-italic font-normal" style={{ color: 'var(--accent)' }}>
                work with.
              </span>
            </h2>

            <div
              className="mt-14 grid grid-cols-1 gap-12 border-t pt-12 md:grid-cols-3 md:gap-10"
              style={{ borderColor: 'var(--rule-light)' }}
            >
              {SKILLS.map((group) => (
                <div key={group.id} className="flex flex-col">
                  <h3 className="text-[20px] font-bold tracking-[-0.02em]">
                    {group.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.65]" style={{ color: 'var(--muted)' }}>
                    {group.summary}
                  </p>
                  <p className="mt-5 font-mono text-[13px] font-medium leading-[1.8]" style={{ color: 'var(--ink)' }}>
                    {group.tools.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            BAND 5 — DEEP CHARCOAL GREY (#1E1E21) · Currently Exploring
            ================================================================ */}
        <section
          data-band="graphite"
          className="w-full py-24 md:py-28"
          style={{ backgroundColor: 'var(--graphite)', color: 'var(--ink-dark)' }}
        >
          <div className="wrap reveal-item">
            <div className="max-w-[52ch]">
              <p className="font-mono text-[12px] font-medium" style={{ color: 'var(--accent-dark)' }}>
                Currently learning
              </p>
              <h2 className="mt-3 text-[clamp(2rem,3.8vw,2.9rem)] leading-[1.12] font-bold tracking-[-0.03em]">
                What&rsquo;s on my desk{' '}
                <span className="font-editorial-italic font-normal" style={{ color: 'var(--accent-dark)' }}>
                  right now.
                </span>
              </h2>
            </div>

            <div
              className="mt-14 grid grid-cols-1 gap-10 border-t pt-12 md:grid-cols-3"
              style={{ borderColor: 'var(--rule-dark)' }}
            >
              {EXPLORING.map((item) => (
                <div key={item.title}>
                  <h3 className="text-[19px] font-semibold tracking-[-0.015em]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.68]" style={{ color: 'var(--muted-dark)' }}>
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            BAND 6 — SOFT WARM GREY (#F0F0EE) · Warm Human Contact
            ================================================================ */}
        <section
          id="contact"
          data-band="grey"
          className="w-full py-24 md:py-32"
          style={{ backgroundColor: 'var(--grey)' }}
        >
          <div className="wrap reveal-item">
            <p className="font-mono text-[12px] font-medium" style={{ color: 'var(--accent)' }}>
              Get in touch
            </p>
            <h2 className="mt-3 max-w-[16ch] text-[clamp(2.3rem,5vw,3.9rem)] leading-[1.08] font-extrabold tracking-[-0.035em]">
              Let&rsquo;s build something{' '}
              <span className="font-editorial-italic font-normal" style={{ color: 'var(--accent)' }}>
                useful together.
              </span>
            </h2>
            <p className="mt-5 max-w-[50ch] text-[16px] leading-[1.68]" style={{ color: 'var(--muted)' }}>
              Always happy to talk about internships, Python &amp; backend collaborations, data
              projects, or anything you&rsquo;re building.
            </p>

            <button
              type="button"
              onClick={handleCopy}
              className="mt-9 block text-left text-[clamp(1.45rem,3.6vw,2.6rem)] font-bold tracking-[-0.03em] break-all transition-colors hover:text-[#881F35]"
            >
              {PROFILE.email}
            </button>
            <p className="mt-2 font-mono text-[12px]" style={{ color: copied ? 'var(--accent)' : 'var(--muted)' }} aria-live="polite">
              {copied ? 'Copied to clipboard ✓' : 'Click email to copy'}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-[10px] px-6 py-3.5 text-[14.5px] font-semibold transition-colors hover:!bg-[#881F35]"
                style={{ backgroundColor: 'var(--black)', color: 'var(--pure)' }}
              >
                Send an email →
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[10px] border px-5 py-3.5 text-[14.5px] font-semibold transition-colors hover:border-[#881F35] hover:text-[#881F35]"
                style={{ backgroundColor: 'var(--pure)', borderColor: 'var(--rule-light)' }}
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[10px] border px-5 py-3.5 text-[14.5px] font-semibold transition-colors hover:border-[#881F35] hover:text-[#881F35]"
                style={{ backgroundColor: 'var(--pure)', borderColor: 'var(--rule-light)' }}
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Solid Obsidian Footer */}
      <footer style={{ backgroundColor: 'var(--black)', color: 'var(--ink-dark)' }}>
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-7 text-[13px]">
          <span style={{ color: 'var(--muted-dark)' }}>
            © 2026 {PROFILE.fullName} · {PROFILE.university}
          </span>
          <span style={{ color: 'var(--muted-dark)' }}>
            {PROFILE.location} · Class of {PROFILE.graduation}
          </span>
          <a href="#top" className="soft-link soft-link--dark font-medium" style={{ color: 'var(--ink-dark)' }}>
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
