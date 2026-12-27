import { motion, useReducedMotion } from 'framer-motion';

interface AnimatedHeadingProps {
  text: string;
  className?: string;
  highlightFirst?: boolean;
}

/**
 * Reusable scroll-triggered heading reveal.
 * Word-by-word rise & unblur (conjunct-safe for Tamil) with subtle animated underline shimmer.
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
        const isShimmer = highlightFirst && idx === 0;
        return (
          <span
            key={`${word}-${idx}`}
            className="mr-[0.26em] inline-block py-[0.03em] align-baseline last:mr-0"
          >
            <motion.span
              className={`inline-block ${isShimmer ? 'text-gold-shimmer' : ''}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20, filter: 'blur(3px)' }
              }
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.48,
                delay: Math.min(idx * 0.068, 0.45),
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
