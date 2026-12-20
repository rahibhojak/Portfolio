import { motion } from 'framer-motion';

interface SectionRuleProps {
  dark?: boolean;
  className?: string;
}

export function SectionRule({ dark = false, className = '' }: SectionRuleProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className={`h-px w-full origin-left ${className}`}
      style={{ backgroundColor: dark ? 'var(--rule-dark)' : 'var(--rule-light)' }}
    />
  );
}
