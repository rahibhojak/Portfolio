import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface Greeting {
  word: string;
  duration: number;
  fade: number;
  italic?: boolean;
  accent?: boolean;
  dotAccent?: boolean;
}

// Starts slow and accelerates briskly to rapid-fire; uses only the site's existing fonts
const GREETINGS: Greeting[] = [
  { word: 'Hello', duration: 640, fade: 0.44 },
  { word: 'Bonjour', duration: 440, fade: 0.34, italic: true },
  { word: 'Hola', duration: 330, fade: 0.27 },
  { word: 'Ciao', duration: 260, fade: 0.22, italic: true },
  { word: 'Namaste', duration: 215, fade: 0.19, accent: true },
  { word: 'Olá', duration: 180, fade: 0.16 },
  { word: 'Hallo', duration: 155, fade: 0.14 },
  { word: 'Hej', duration: 135, fade: 0.125, italic: true },
  { word: 'Merhaba', duration: 118, fade: 0.11 },
  { word: 'Szia', duration: 104, fade: 0.1 },
  { word: 'Salut', duration: 94, fade: 0.092, italic: true },
  { word: 'Ahoj', duration: 86, fade: 0.085 },
  { word: 'Terve', duration: 80, fade: 0.08 },
  { word: 'Aloha', duration: 74, fade: 0.075, italic: true },
  { word: 'Kem cho', duration: 70, fade: 0.07, accent: true },
  { word: 'Kamusta', duration: 66, fade: 0.066 },
  { word: 'Jambo', duration: 62, fade: 0.062 },
  { word: 'Halo', duration: 58, fade: 0.06, italic: true },
  { word: 'Bula', duration: 56, fade: 0.056 },
  { word: 'Shalom', duration: 54, fade: 0.055 },
  { word: 'Salaam', duration: 52, fade: 0.052, italic: true },
  { word: 'Sveiki', duration: 52, fade: 0.052 },
  { word: 'Zdravo', duration: 50, fade: 0.05 },
  { word: 'Yassas', duration: 50, fade: 0.05 },
  { word: 'Kia ora', duration: 50, fade: 0.05, italic: true },
  { word: 'Vanakkam', duration: 50, fade: 0.05, accent: true },
  { word: 'Sawubona', duration: 50, fade: 0.05 },
  { word: 'Hello', duration: 520, fade: 0.3, dotAccent: true },
];

interface IntroSplashProps {
  visible: boolean;
  onComplete: () => void;
}

export function IntroSplash({ visible, onComplete }: IntroSplashProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const current = GREETINGS[index];
    const timer = window.setTimeout(() => {
      if (index < GREETINGS.length - 1) {
        setIndex((i) => i + 1);
      } else {
        onComplete();
      }
    }, current.duration);

    return () => window.clearTimeout(timer);
  }, [index, visible, onComplete]);

  const current = GREETINGS[index];
  const progress = (index + 1) / GREETINGS.length;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="presentation"
          aria-label="Welcome"
          data-band="black"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            opacity: 0.96,
            borderBottomLeftRadius: '44px',
            borderBottomRightRadius: '44px',
            pointerEvents: 'none',
            transition: { duration: 0.88, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[450] flex items-center justify-center overflow-hidden px-5 select-none"
          style={{
            backgroundColor: 'var(--black)',
            color: 'var(--ink-dark)',
            minHeight: '100svh',
          }}
        >
          {/* Subtle breathing wine-rose aura inside the dark canvas */}
          <motion.div
            aria-hidden="true"
            animate={{
              scale: [0.92, 1.18, 1],
              opacity: [0.22, 0.42, 0.28],
            }}
            transition={{ duration: 3.9, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-1/2 left-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] sm:h-[420px] sm:w-[420px]"
            style={{
              background:
                'radial-gradient(circle, rgba(224,163,174,0.34) 0%, rgba(136,31,53,0.22) 48%, transparent 74%)',
            }}
          />

          {/* Faint expanding horizon hairline reacting gently to cadence */}
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[18%] left-1/2 h-px w-[min(180px,46vw)] -translate-x-1/2 origin-center"
            style={{ backgroundColor: 'rgba(224, 163, 174, 0.32)' }}
            initial={{ scaleX: 0, opacity: 0.4 }}
            animate={{ scaleX: progress, opacity: progress === 1 ? 0.7 : 0.32 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Mobile-safe centered greeting word with overlapping blur + glide dissolve */}
          <div className="relative flex h-[1.4em] w-full max-w-[92vw] items-center justify-center text-[clamp(2.45rem,11.5vw,7.25rem)]">
            <AnimatePresence initial={false}>
              <motion.span
                key={`${index}-${current.word}`}
                initial={{
                  opacity: 0,
                  y: 16,
                  filter: 'blur(16px)',
                  scale: 0.95,
                  letterSpacing: '0.02em',
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  scale: 1,
                  letterSpacing: current.italic ? '-0.02em' : '-0.04em',
                  transition: { duration: current.fade, ease: [0.22, 1, 0.36, 1] },
                }}
                exit={{
                  opacity: 0,
                  y: -16,
                  filter: 'blur(16px)',
                  scale: 1.03,
                  transition: { duration: current.fade, ease: [0.4, 0, 0.2, 1] },
                }}
                className={`absolute leading-[1.12] whitespace-nowrap ${
                  current.italic ? 'font-editorial-italic font-normal' : 'font-extrabold'
                }`}
                style={{
                  color: current.accent ? 'var(--accent-dark)' : 'var(--ink-dark)',
                }}
              >
                {current.word}
                {current.dotAccent && (
                  <span style={{ color: 'var(--accent-dark)' }}>.</span>
                )}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
