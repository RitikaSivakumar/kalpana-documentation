import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Top golden-burgundy scroll progress bar with glowing leading spark dot.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const sparkOpacity = useTransform(scaleX, [0, 0.02, 1], [0, 1, 1]);

  return (
    <div
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[3px] bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        style={{ scaleX }}
        className="relative h-full origin-left bg-gradient-to-r from-[#B5123A] via-[#F4C542] to-[#B5123A] shadow-[0_0_8px_rgba(244,197,66,0.5)]"
      >
        <motion.span
          style={{ opacity: sparkOpacity }}
          className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#FFF4C2] shadow-[0_0_10px_rgba(244,197,66,0.95)]"
        />
      </motion.div>
    </div>
  );
}
