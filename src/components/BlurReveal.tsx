import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface BlurRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function BlurReveal({ children, className = '', delay = 0, y = 24 }: BlurRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(12px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
