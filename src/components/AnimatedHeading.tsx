import { motion, useReducedMotion } from 'framer-motion';

interface AnimatedHeadingProps {
  text: string;
  className?: string;
  highlightFirst?: boolean;
}

/**
 * Reusable scroll-triggered heading reveal.
 * GPU-friendly word-by-word rise & fade (conjunct-safe for Tamil) triggered once per viewport entry.
 */
export default function AnimatedHeading({
  text,
  className = '',
  highlightFirst = false,
}: AnimatedHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');

  return (
    <h2 className={`relative ${className}`}>
      {words.map((word, idx) => {
        const isHighlight = highlightFirst && idx === 0;
        return (
          <span
            key={`${word}-${idx}`}
            className="mr-[0.26em] inline-block py-[0.03em] align-baseline last:mr-0"
          >
            <motion.span
              className={`inline-block ${isHighlight ? 'text-gold-shimmer' : ''}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 18 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.46,
                delay: Math.min(idx * 0.055, 0.4),
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </h2>
  );
}
