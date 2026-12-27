import { useRef, type ReactNode, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

interface MagneticBaseProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  ariaLabel?: string;
  title?: string;
}

interface MagneticAnchorProps extends MagneticBaseProps {
  as?: 'a';
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
}

interface MagneticButtonElementProps extends MagneticBaseProps {
  as: 'button';
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
}

type MagneticProps = MagneticAnchorProps | MagneticButtonElementProps;

/**
 * Tactile magnetic hover wrapper for primary CTAs and key buttons.
 * Uses GPU-accelerated transform springs and gracefully disables on reduced motion.
 */
export default function MagneticButton(props: MagneticProps) {
  const { children, className = '', strength = 0.22, ariaLabel, title } = props;
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.4 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const motionStyle = prefersReducedMotion ? undefined : { x, y };

  if (props.as === 'button') {
    return (
      <motion.button
        ref={ref}
        type={props.type ?? 'button'}
        onClick={props.onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={motionStyle}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
        aria-label={ariaLabel}
        title={title}
        className={`btn-shimmer transition-shadow duration-300 hover:shadow-[0_10px_28px_rgba(244,197,66,0.32)] ${className}`}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.a
      ref={ref}
      href={props.href}
      target={props.target}
      rel={props.rel}
      onClick={props.onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={motionStyle}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      aria-label={ariaLabel}
      title={title}
      className={`btn-shimmer transition-shadow duration-300 hover:shadow-[0_10px_28px_rgba(244,197,66,0.32)] ${className}`}
    >
      {children}
    </motion.a>
  );
}
