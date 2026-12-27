import { motion, useReducedMotion } from 'framer-motion';

interface AnimatedHeadingProps {
  text: string;
  className?: string;
}

/**
 * Reusable scroll-triggered heading reveal.
 * Uses smooth word-by-word rise & unblur so both English serif letters
 * and Tamil conjunct ligatures remain crisp and never clip.
 */
export default function AnimatedHeading({ text, className = '' }: AnimatedHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');

  return (
    <h2 className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="mr-[0.26em] inline-block py-[0.03em] align-baseline last:mr-0"
        >
          <motion.span
            className="inline-block"
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 18, filter: 'blur(3px)' }
            }
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.46,
              delay: Math.min(idx * 0.065, 0.42),
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h2>
  );
}
