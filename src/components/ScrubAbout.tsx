import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface WordItem {
  text: string;
  italic?: boolean;
}

const WORDS: WordItem[] = [
  { text: 'I' },
  { text: 'like' },
  { text: 'building' },
  { text: 'software' },
  { text: 'where' },
  { text: 'clean', italic: true },
  { text: 'data', italic: true },
  { text: 'meets' },
  { text: 'thoughtful' },
  { text: 'backend' },
  { text: 'logic' },
  { text: '—' },
  { text: 'easy' },
  { text: 'to' },
  { text: 'read,' },
  { text: 'reliable' },
  { text: 'to' },
  { text: 'use,' },
  { text: 'and' },
  { text: 'actually', italic: true },
  { text: 'useful.', italic: true },
];

function Word({
  word,
  progress,
  start,
  end,
}: {
  word: WordItem;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  const filter = useTransform(progress, [start, end], ['blur(6px)', 'blur(0px)']);

  return (
    <motion.span
      style={{
        opacity,
        filter,
        color: word.italic ? 'var(--accent)' : 'var(--ink)',
      }}
      className={`mr-[0.26em] inline-block will-change-[opacity,filter] ${
        word.italic ? 'font-editorial-italic font-normal' : 'font-bold'
      }`}
    >
      {word.text}
    </motion.span>
  );
}

export function ScrubAbout() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.88', 'end 0.44'],
  });

  return (
    <p
      ref={ref}
      className="max-w-[920px] text-[clamp(1.6rem,3.8vw,3.1rem)] leading-[1.22] tracking-[-0.03em] md:leading-[1.2]"
    >
      {WORDS.map((word, idx) => {
        const start = idx / WORDS.length;
        const end = Math.min(start + 2.3 / WORDS.length, 1);
        return (
          <Word
            key={`${word.text}-${idx}`}
            word={word}
            progress={scrollYProgress}
            start={start}
            end={end}
          />
        );
      })}
    </p>
  );
}
