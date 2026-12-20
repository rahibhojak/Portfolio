import { useCallback, useEffect, useRef, useState } from 'react';
import { CRAFT_PLATES, NAV_LINKS, PROFILE, STATEMENT_NUMBERS } from './data/portfolio';
import { HeroArtwork } from './components/HeroArtwork';
import { RetailPulsePlate } from './components/RetailPulsePlate';

function CraftMotif({ type }: { type: 'wave' | 'grid' | 'layers' | 'arc' }) {
  if (type === 'wave') {
    return (
      <svg viewBox="0 0 84 44" className="h-11 w-[84px]" fill="none" aria-hidden="true">
        <line x1="0" y1="38" x2="84" y2="38" stroke="#DCD7CD" strokeWidth="1" />
        <path d="M2 32 C18 30, 26 14, 42 20 C58 26, 68 8, 82 10" stroke="#8C3B2B" strokeWidth="1.6" />
        <rect x="40" y="18" width="4" height="4" fill="#1A1918" />
      </svg>
    );
  }
  if (type === 'grid') {
    return (
      <svg viewBox="0 0 84 44" className="h-11 w-[84px]" fill="none" aria-hidden="true">
        <rect x="2" y="6" width="20" height="32" stroke="#1A1918" strokeOpacity="0.28" strokeWidth="1" />
        <rect x="32" y="6" width="20" height="32" stroke="#8C3B2B" strokeWidth="1" />
        <rect x="62" y="6" width="20" height="32" stroke="#1A1918" strokeOpacity="0.28" strokeWidth="1" />
        <line x1="22" y1="22" x2="32" y2="22" stroke="#8C3B2B" strokeWidth="1" />
        <line x1="52" y1="22" x2="62" y2="22" stroke="#8C3B2B" strokeWidth="1" />
      </svg>
    );
  }
  if (type === 'layers') {
    return (
      <svg viewBox="0 0 84 44" className="h-11 w-[84px]" fill="none" aria-hidden="true">
        <line x1="6" y1="10" x2="78" y2="10" stroke="#1A1918" strokeWidth="1.2" />
        <line x1="6" y1="20" x2="66" y2="20" stroke="#8C3B2B" strokeWidth="1.2" />
        <line x1="6" y1="30" x2="78" y2="30" stroke="#1A1918" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="6" y1="38" x2="54" y2="38" stroke="#1A1918" strokeOpacity="0.28" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 84 44" className="h-11 w-[84px]" fill="none" aria-hidden="true">
      <path d="M12 40 A30 30 0 0 1 72 40" stroke="#1A1918" strokeOpacity="0.3" strokeWidth="1" />
      <path d="M24 40 A18 18 0 0 1 60 40" stroke="#8C3B2B" strokeWidth="1.5" />
      <rect x="40" y="19" width="4" height="4" fill="#8C3B2B" />
    </svg>
  );
}

export function App() {
  const [overDark, setOverDark] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const workEl = document.getElementById('work');
      if (workEl) {
        const rect = workEl.getBoundingClientRect();
        setOverDark(rect.top < 64 && rect.bottom > 64);
      }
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

  const headerInk = overDark ? 'var(--bg)' : 'var(--ink)';
  const headerMuted = overDark ? 'var(--ink-muted)' : 'var(--muted)';

  return (
    <div id="top" className="min-h-screen" style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}>
      {/* Top Minimal Architectural Folio Bar */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300"
        style={{
          backgroundColor: overDark ? 'rgba(26, 25, 24, 0.92)' : 'rgba(247, 245, 240, 0.92)',
          borderColor: overDark ? 'var(--ink-rule)' : 'var(--rule)',
        }}
      >
        <div className="gallery-shell flex h-[68px] items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-3.5" style={{ color: headerInk }}>
            <span
              className="inline-flex h-8 w-8 items-center justify-center border font-serif text-[15px]"
              style={{ borderColor: overDark ? 'rgba(247,245,240,0.4)' : 'var(--ink)' }}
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
                  style={{ color: active ? headerInk : headerMuted }}
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-[4px] w-[4px]"
                    style={{ backgroundColor: active ? 'var(--accent)' : 'transparent' }}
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
              color: headerInk,
              borderBottom: `1px solid ${overDark ? 'rgba(247,245,240,0.35)' : 'var(--rule)'}`,
            }}
          >
            Inquire
          </a>
        </div>
      </header>

      <main>
        {/* ================================================================
            BAND 1 — FULL-VIEWPORT EXHIBITION COVER (Hero)
            ================================================================ */}
        <section className="gallery-shell pt-14 pb-20 md:pt-20 md:pb-28">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Monumental Editorial Cover Title */}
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
                  className="meta-label inline-flex items-center gap-3 px-6 py-4 transition-colors hover:!bg-[#8C3B2B]"
                  style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                >
                  View RetailPulse →
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="meta-label border px-5 py-4 transition-colors hover:border-[#8C3B2B] hover:text-[#8C3B2B]"
                  style={{
                    borderColor: copied ? 'var(--accent)' : 'var(--rule)',
                    color: copied ? 'var(--accent)' : 'var(--ink)',
                  }}
                >
                  {copied ? 'Copied Email' : 'Copy Email'}
                </button>
              </div>
            </div>

            {/* Bespoke Architectural Data Print Artwork */}
            <div className="lg:col-span-5">
              <HeroArtwork />
            </div>
          </div>

          {/* Quiet Horizon Strip */}
          <div
            className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t pt-5"
            style={{ borderColor: 'var(--rule)' }}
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
        </section>

        {/* ================================================================
            BAND 2 — FULL-BLEED TRAVERTINE STATEMENT SPREAD
            ================================================================ */}
        <section id="statement" className="w-full border-y py-24 md:py-32" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--rule)' }}>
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

                {/* Expansive Serif Numerals — Breathing Air, Not a Resume Box */}
                <div
                  className="mt-16 grid grid-cols-1 gap-10 border-t pt-12 sm:grid-cols-3"
                  style={{ borderColor: 'var(--rule)' }}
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
            BAND 3 — FULL-BLEED ESPRESSO EXHIBITION PLATE (RetailPulse)
            ================================================================ */}
        <RetailPulsePlate />

        {/* ================================================================
            BAND 4 — CRAFT & MEDIUMS (2×2 Architectural Gallery Plates)
            ================================================================ */}
        <section id="craft" className="gallery-shell py-24 md:py-32">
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
            style={{ backgroundColor: 'var(--rule)', borderColor: 'var(--rule)' }}
          >
            {CRAFT_PLATES.map((plate, i) => (
              <article
                key={plate.num}
                className="flex min-h-[260px] flex-col justify-between p-8 transition-colors duration-300 md:p-11"
                style={{
                  backgroundColor: i === 1 || i === 2 ? 'var(--surface)' : 'var(--bg)',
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
        </section>

        {/* ================================================================
            BAND 5 — EDITORIAL MARGIN NOTE (Active Django Study)
            ================================================================ */}
        <section className="w-full border-t py-20 md:py-24" style={{ borderColor: 'var(--rule)' }}>
          <div className="gallery-shell fade-up grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p
                className="font-editorial text-[clamp(3.6rem,7vw,6.2rem)] leading-none italic"
                style={{ color: 'var(--surface)', WebkitTextStroke: '1px #1A1918' }}
                aria-hidden="true"
              >
                Django
              </p>
            </div>
            <div className="lg:col-span-7">
              <p className="meta-label flex items-center gap-2.5" style={{ color: 'var(--accent)' }}>
                <span className="micro-sq" aria-hidden="true" />
                Currently Studying · 2026
              </p>
              <p className="mt-4 max-w-[54ch] text-[16.5px] leading-[1.7]" style={{ color: 'var(--ink)' }}>
                Alongside third-year coursework at {PROFILE.university}, I am actively learning{' '}
                <strong className="font-medium">Django</strong>—exploring structured routing, ORM
                patterns, authentication, and server-side architecture to pair with my REST API work
                in FastAPI and PostgreSQL.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================
            BAND 6 — GRAND GALLERY CLOSING
            ================================================================ */}
        <section id="contact" className="w-full border-t py-24 md:py-32" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--rule)' }}>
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
              style={{ borderColor: 'var(--rule)' }}
            >
              <button
                type="button"
                onClick={handleCopy}
                className="font-editorial text-left text-[clamp(1.9rem,4.4vw,3.6rem)] leading-none italic break-all transition-colors hover:text-[#8C3B2B]"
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
                className="meta-label px-6 py-4 transition-colors hover:!bg-[#8C3B2B]"
                style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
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

      {/* Solid Architectural Colophon Strip */}
      <footer style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}>
        <div className="gallery-shell flex flex-wrap items-center justify-between gap-4 py-6">
          <span className="meta-label" style={{ color: 'var(--ink-muted)' }}>
            © 2026 {PROFILE.fullName}
          </span>
          <span className="meta-label" style={{ color: 'var(--ink-muted)' }}>
            {PROFILE.university} · {PROFILE.location}
          </span>
          <a href="#top" className="meta-label transition-colors hover:text-[#F7F5F0]" style={{ color: 'var(--bg)' }}>
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
