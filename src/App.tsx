import { useCallback, useEffect, useRef, useState } from 'react';
import { CRAFT_PLATES, NAV_LINKS, PROFILE, STATEMENT_NUMBERS } from './data/portfolio';
import { HeroArtwork } from './components/HeroArtwork';
import { RetailPulsePlate } from './components/RetailPulsePlate';

function CraftMotif({ type }: { type: 'wave' | 'grid' | 'layers' | 'arc' }) {
  if (type === 'wave') {
    return (
      <svg viewBox="0 0 84 44" className="h-11 w-[84px]" fill="none" aria-hidden="true">
        <line x1="0" y1="38" x2="84" y2="38" stroke="#D6D6D1" strokeWidth="1" />
        <path d="M2 32 C18 30, 26 14, 42 20 C58 26, 68 8, 82 10" stroke="#6E1E2B" strokeWidth="1.6" />
        <rect x="40" y="18" width="4" height="4" fill="#0B0B0C" />
      </svg>
    );
  }
  if (type === 'grid') {
    return (
      <svg viewBox="0 0 84 44" className="h-11 w-[84px]" fill="none" aria-hidden="true">
        <rect x="2" y="6" width="20" height="32" stroke="#0B0B0C" strokeOpacity="0.28" strokeWidth="1" />
        <rect x="32" y="6" width="20" height="32" stroke="#6E1E2B" strokeWidth="1" />
        <rect x="62" y="6" width="20" height="32" stroke="#0B0B0C" strokeOpacity="0.28" strokeWidth="1" />
        <line x1="22" y1="22" x2="32" y2="22" stroke="#6E1E2B" strokeWidth="1" />
        <line x1="52" y1="22" x2="62" y2="22" stroke="#6E1E2B" strokeWidth="1" />
      </svg>
    );
  }
  if (type === 'layers') {
    return (
      <svg viewBox="0 0 84 44" className="h-11 w-[84px]" fill="none" aria-hidden="true">
        <line x1="6" y1="10" x2="78" y2="10" stroke="#0B0B0C" strokeWidth="1.2" />
        <line x1="6" y1="20" x2="66" y2="20" stroke="#6E1E2B" strokeWidth="1.2" />
        <line x1="6" y1="30" x2="78" y2="30" stroke="#0B0B0C" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="6" y1="38" x2="54" y2="38" stroke="#0B0B0C" strokeOpacity="0.28" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 84 44" className="h-11 w-[84px]" fill="none" aria-hidden="true">
      <path d="M12 40 A30 30 0 0 1 72 40" stroke="#0B0B0C" strokeOpacity="0.3" strokeWidth="1" />
      <path d="M24 40 A18 18 0 0 1 60 40" stroke="#6E1E2B" strokeWidth="1.5" />
      <rect x="40" y="19" width="4" height="4" fill="#6E1E2B" />
    </svg>
  );
}

type BandTone = 'white' | 'stone' | 'black' | 'graphite' | 'ash';

const HEADER_STYLES: Record<BandTone, { bg: string; border: string; ink: string; muted: string; accent: string }> = {
  white: {
    bg: 'rgba(255, 255, 255, 0.92)',
    border: 'var(--rule-light)',
    ink: 'var(--ink)',
    muted: 'var(--muted)',
    accent: 'var(--accent)',
  },
  stone: {
    bg: 'rgba(233, 233, 230, 0.92)',
    border: 'var(--rule-light)',
    ink: 'var(--ink)',
    muted: 'var(--muted)',
    accent: 'var(--accent)',
  },
  ash: {
    bg: 'rgba(242, 242, 239, 0.92)',
    border: 'var(--rule-light)',
    ink: 'var(--ink)',
    muted: 'var(--muted)',
    accent: 'var(--accent)',
  },
  black: {
    bg: 'rgba(11, 11, 12, 0.92)',
    border: 'var(--rule-dark)',
    ink: 'var(--ink-on-dark)',
    muted: 'var(--muted-on-dark)',
    accent: 'var(--accent-on-dark)',
  },
  graphite: {
    bg: 'rgba(35, 35, 38, 0.92)',
    border: 'var(--rule-graphite)',
    ink: 'var(--ink-on-dark)',
    muted: 'var(--muted-on-dark)',
    accent: 'var(--accent-on-dark)',
  },
};

export function App() {
  const [bandTone, setBandTone] = useState<BandTone>('white');
  const [activeId, setActiveId] = useState('');
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0);

      // Detect which tonal band currently sits behind the sticky header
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

    const reveals = document.querySelectorAll('.fade-up');
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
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

  const header = HEADER_STYLES[bandTone];
  const isDarkHeader = bandTone === 'black' || bandTone === 'graphite';

  return (
    <div id="top" className="min-h-screen" style={{ backgroundColor: 'var(--white)', color: 'var(--ink)' }}>
      {/* Adaptive Sticky Folio Bar — seamlessly matches White / Stone / Black / Graphite / Ash */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300"
        style={{ backgroundColor: header.bg, borderColor: header.border }}
      >
        <div className="gallery-shell flex h-[68px] items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-3.5" style={{ color: header.ink }}>
            <span
              className="inline-flex h-8 w-8 items-center justify-center border font-serif text-[15px] transition-colors duration-300"
              style={{ borderColor: isDarkHeader ? 'rgba(255,255,255,0.42)' : 'var(--ink)' }}
            >
              {PROFILE.monogram}
            </span>
            <span className="text-[14px] font-medium tracking-[0.01em]">{PROFILE.fullName}</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="meta-label flex items-center gap-2 py-1 transition-colors"
                  style={{ color: active ? header.ink : header.muted }}
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-[4px] w-[4px] transition-colors"
                    style={{ backgroundColor: active ? header.accent : 'transparent' }}
                  />
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href={`mailto:${PROFILE.email}`}
            className="meta-label pb-0.5 transition-colors"
            style={{
              color: header.ink,
              borderBottom: `1px solid ${header.border}`,
            }}
          >
            Inquire
          </a>
        </div>

        {/* Crisp 2px reading progress hairline */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full origin-left transition-colors duration-300"
          style={{
            transform: `scaleX(${progress})`,
            backgroundColor: header.accent,
          }}
        />
      </header>

      <main>
        {/* ================================================================
            BAND 1 — CRISP GALLERY WHITE (#FFFFFF) · Exhibition Cover Hero
            ================================================================ */}
        <section data-band="white" className="w-full" style={{ backgroundColor: 'var(--white)', color: 'var(--ink)' }}>
          <div className="gallery-shell pt-14 pb-20 md:pt-20 md:pb-28">
            <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <p className="meta-label mb-8 flex items-center gap-2.5" style={{ color: 'var(--muted)' }}>
                  <span className="micro-sq" aria-hidden="true" />
                  {PROFILE.university} · Class of {PROFILE.graduation}
                </p>

                <h1 className="font-editorial text-[clamp(4.4rem,12.2vw,9.4rem)] leading-[0.88] tracking-[-0.025em]">
                  <span className="block">{PROFILE.firstName}</span>
                  <span className="block italic" style={{ color: 'var(--accent)' }}>
                    {PROFILE.lastName}
                  </span>
                </h1>

                <p
                  className="mt-10 max-w-[42ch] text-[clamp(16px,1.4vw,18px)] leading-[1.65]"
                  style={{ color: 'var(--muted)' }}
                >
                  {PROFILE.tagline}
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <a
                    href="#work"
                    className="meta-label inline-flex items-center gap-3 px-6 py-4 transition-colors hover:!bg-[#6E1E2B]"
                    style={{ backgroundColor: 'var(--black)', color: 'var(--white)' }}
                  >
                    View RetailPulse →
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="meta-label border px-5 py-4 transition-colors hover:border-[#6E1E2B] hover:text-[#6E1E2B]"
                    style={{
                      borderColor: copied ? 'var(--accent)' : 'var(--rule-light)',
                      color: copied ? 'var(--accent)' : 'var(--ink)',
                    }}
                  >
                    {copied ? 'Copied Email' : 'Copy Email'}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroArtwork />
              </div>
            </div>

            <div
              className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t pt-5"
              style={{ borderColor: 'var(--rule-light)' }}
            >
              <span className="meta-label" style={{ color: 'var(--muted)' }}>
                AI · Data Analysis · Backend Engineering
              </span>
              <div className="flex items-center gap-6">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="meta-label gallery-link"
                  style={{ color: 'var(--ink)', borderColor: 'transparent' }}
                >
                  GitHub ↗
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="meta-label gallery-link"
                  style={{ color: 'var(--ink)', borderColor: 'transparent' }}
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            BAND 2 — ARCHITECTURAL STONE GREY (#E9E9E6) · Statement Spread
            ================================================================ */}
        <section
          id="statement"
          data-band="stone"
          className="w-full border-t py-24 md:py-32"
          style={{ backgroundColor: 'var(--stone)', borderColor: 'var(--rule-light)', color: 'var(--ink)' }}
        >
          <div className="gallery-shell">
            <div className="fade-up grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <span className="meta-label flex items-center gap-2.5" style={{ color: 'var(--ink)' }}>
                  <span className="micro-sq" aria-hidden="true" />
                  01 / Editorial Note
                </span>
              </div>

              <div className="lg:col-span-9">
                <h2 className="font-editorial text-[clamp(2.4rem,5vw,4.3rem)] leading-[1.06] tracking-[-0.015em]">
                  Turning raw data into{' '}
                  <em style={{ color: 'var(--accent)' }}>clear structure</em>—where Python
                  pipelines meet dependable backend craft.
                </h2>

                <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
                  <p className="text-[15.5px] leading-[1.72]" style={{ color: 'var(--ink)' }}>
                    Good software starts beneath the surface. Before a dashboard is worth opening,
                    the underlying relational schema has to stay consistent, the data transformations
                    have to be repeatable, and the API contract has to stay simple.
                  </p>
                  <p className="text-[15.5px] leading-[1.72]" style={{ color: 'var(--muted)' }}>
                    Across Python, Pandas, NumPy, Matplotlib, FastAPI, PostgreSQL, and SQLAlchemy, I
                    enjoy building systems that feel calm, readable, and thoughtfully engineered.
                  </p>
                </div>

                <div
                  className="mt-16 grid grid-cols-1 gap-10 border-t pt-12 sm:grid-cols-3"
                  style={{ borderColor: 'var(--rule-light)' }}
                >
                  {STATEMENT_NUMBERS.map((item) => (
                    <div key={item.label}>
                      <p className="metric-numeral text-[clamp(3.2rem,5.4vw,4.7rem)]">
                        {item.num}
                        {item.suffix && (
                          <span className="ml-1 text-[0.42em] italic" style={{ color: 'var(--accent)' }}>
                            {item.suffix}
                          </span>
                        )}
                      </p>
                      <p className="meta-label mt-4" style={{ color: 'var(--muted)' }}>
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            BAND 3 — DEEP OBSIDIAN BLACK (#0B0B0C) · RetailPulse Exhibition
            ================================================================ */}
        <RetailPulsePlate />

        {/* ================================================================
            BAND 4 — CRISP GALLERY WHITE (#FFFFFF) · Craft & Mediums
            ================================================================ */}
        <section id="craft" data-band="white" className="w-full py-24 md:py-32" style={{ backgroundColor: 'var(--white)', color: 'var(--ink)' }}>
          <div className="gallery-shell">
            <div className="fade-up mb-14 flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="meta-label flex items-center gap-2.5" style={{ color: 'var(--muted)' }}>
                  <span className="micro-sq" aria-hidden="true" />
                  03 / Practice &amp; Mediums
                </span>
                <h2 className="font-editorial mt-4 text-[clamp(2.6rem,5.4vw,4.5rem)] leading-[1.02]">
                  Tools of the <em style={{ color: 'var(--accent)' }}>craft.</em>
                </h2>
              </div>
              <p className="max-w-[36ch] text-[14.5px] leading-[1.6]" style={{ color: 'var(--muted)' }}>
                A focused toolkit built around Python data workflows, relational APIs, and clean web
                interfaces.
              </p>
            </div>

            <div
              className="fade-up grid grid-cols-1 gap-px border md:grid-cols-2"
              style={{ backgroundColor: 'var(--rule-light)', borderColor: 'var(--rule-light)' }}
            >
              {CRAFT_PLATES.map((plate, i) => (
                <article
                  key={plate.num}
                  className="flex min-h-[260px] flex-col justify-between p-8 transition-colors duration-300 md:p-11"
                  style={{
                    backgroundColor: i === 1 || i === 2 ? 'var(--ash)' : 'var(--white)',
                  }}
                >
                  <div className="flex items-start justify-between gap-6">
                    <span className="meta-label" style={{ color: 'var(--accent)' }}>
                      {plate.num} / {plate.area}
                    </span>
                    <CraftMotif type={plate.motif} />
                  </div>

                  <div className="mt-10">
                    <h3 className="font-editorial text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.1]">
                      {plate.headline}
                    </h3>
                    <p className="mt-3 max-w-[44ch] text-[14.5px] leading-[1.65]" style={{ color: 'var(--muted)' }}>
                      {plate.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            BAND 5 — DEEP GRAPHITE GREY (#232326) · Active Django Study
            ================================================================ */}
        <section
          data-band="graphite"
          className="w-full py-24 md:py-28"
          style={{ backgroundColor: 'var(--graphite)', color: 'var(--ink-on-dark)' }}
        >
          <div className="gallery-shell fade-up grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p
                className="font-editorial text-[clamp(4rem,8vw,6.8rem)] leading-none italic"
                style={{ color: 'transparent', WebkitTextStroke: '1px rgba(247,247,245,0.68)' }}
                aria-hidden="true"
              >
                Django
              </p>
            </div>
            <div className="lg:col-span-7">
              <p className="meta-label flex items-center gap-2.5" style={{ color: 'var(--accent-on-dark)' }}>
                <span className="micro-sq micro-sq--dark" aria-hidden="true" />
                Currently Studying · 2026
              </p>
              <p className="mt-5 max-w-[54ch] text-[17px] leading-[1.72]" style={{ color: 'var(--ink-on-dark)' }}>
                Alongside third-year coursework at {PROFILE.university}, I am actively learning{' '}
                <strong className="font-medium">Django</strong>—exploring structured routing, ORM
                patterns, authentication, and server-side architecture to pair with my REST API work
                in FastAPI and PostgreSQL.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================
            BAND 6 — SOFT ASH GREY (#F2F2EF) · Grand Gallery Closing
            ================================================================ */}
        <section
          id="contact"
          data-band="ash"
          className="w-full py-24 md:py-32"
          style={{ backgroundColor: 'var(--ash)', color: 'var(--ink)' }}
        >
          <div className="gallery-shell fade-up">
            <p className="meta-label flex items-center gap-2.5" style={{ color: 'var(--muted)' }}>
              <span className="micro-sq" aria-hidden="true" />
              04 / Correspondence
            </p>

            <h2 className="font-editorial mt-6 text-[clamp(2.8rem,6.4vw,5.4rem)] leading-[1.02] tracking-[-0.02em]">
              Have a project, role, or{' '}
              <em style={{ color: 'var(--accent)' }}>conversation</em> in mind?
            </h2>

            <div
              className="mt-12 flex flex-wrap items-baseline justify-between gap-6 border-t border-b py-8"
              style={{ borderColor: 'var(--rule-light)' }}
            >
              <button
                type="button"
                onClick={handleCopy}
                className="font-editorial text-left text-[clamp(1.9rem,4.4vw,3.6rem)] leading-none italic break-all transition-colors hover:text-[#6E1E2B]"
              >
                {PROFILE.email}
              </button>
              <span className="meta-label" style={{ color: copied ? 'var(--accent)' : 'var(--muted)' }} aria-live="polite">
                {copied ? 'Copied to clipboard' : 'Click address to copy'}
              </span>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href={`mailto:${PROFILE.email}`}
                className="meta-label px-6 py-4 transition-colors hover:!bg-[#6E1E2B]"
                style={{ backgroundColor: 'var(--black)', color: 'var(--white)' }}
              >
                Write an Email ↗
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="meta-label gallery-link"
                style={{ color: 'var(--ink)', borderColor: 'transparent' }}
              >
                {PROFILE.githubDisplay} ↗
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="meta-label gallery-link"
                style={{ color: 'var(--ink)', borderColor: 'transparent' }}
              >
                {PROFILE.linkedinDisplay} ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Solid Obsidian Black Colophon */}
      <footer style={{ backgroundColor: 'var(--black)', color: 'var(--ink-on-dark)' }}>
        <div className="gallery-shell flex flex-wrap items-center justify-between gap-4 py-6">
          <span className="meta-label" style={{ color: 'var(--muted-on-dark)' }}>
            © 2026 {PROFILE.fullName}
          </span>
          <span className="meta-label" style={{ color: 'var(--muted-on-dark)' }}>
            {PROFILE.university} · {PROFILE.location}
          </span>
          <a href="#top" className="meta-label transition-colors hover:text-white" style={{ color: 'var(--ink-on-dark)' }}>
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
