import { motion, useReducedMotion } from 'framer-motion';

interface GoldenDividerProps {
  align?: 'left' | 'center';
  className?: string;
  immediate?: boolean;
  delay?: number;
}

/**
 * Animated golden stroke divider with a delicate glowing center/edge diamond node.
 */
export default function GoldenDivider({
  align = 'center',
  className = '',
  immediate = false,
  delay = 0.15,
}: GoldenDividerProps) {
  const prefersReducedMotion = useReducedMotion();

  const animateProps = immediate
    ? {
        initial: prefersReducedMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 },
        animate: { scaleX: 1, opacity: 1 },
      }
    : {
        initial: prefersReducedMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 },
        whileInView: { scaleX: 1, opacity: 1 },
        viewport: { once: true, amount: 0.5 },
      };

  return (
    <div
      className={`flex items-center gap-2 ${
        align === 'center' ? 'justify-center' : 'justify-start'
      } ${className}`}
      aria-hidden="true"
    >
      {align === 'center' && (
        <motion.span
          {...animateProps}
          transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-[2px] w-12 origin-right rounded-full bg-gradient-to-l from-[#F4C542] to-transparent sm:w-16"
        />
      )}

      <motion.span
        initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0, rotate: 0 }}
        {...(immediate
          ? { animate: { scale: 1, opacity: 1, rotate: 45 } }
          : {
              whileInView: { scale: 1, opacity: 1, rotate: 45 },
              viewport: { once: true, amount: 0.5 },
            })}
        transition={{ duration: 0.45, delay: delay + 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="h-2 w-2 shrink-0 bg-[#F4C542] shadow-[0_0_10px_rgba(244,197,66,0.8)]"
      />

      <motion.span
        {...animateProps}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`h-[2px] origin-left rounded-full bg-gradient-to-r from-[#F4C542] to-transparent ${
          align === 'center' ? 'w-12 sm:w-16' : 'w-24 sm:w-28'
        }`}
      />
    </div>
  );
}
