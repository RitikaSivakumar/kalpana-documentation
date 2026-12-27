import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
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

interface RippleState {
  id: number;
  x: number;
  y: number;
  size: number;
}

/**
 * Tactile magnetic hover wrapper with golden shimmer sweep and click ripple effect.
 * Uses GPU-accelerated transform springs and gracefully disables on reduced motion.
 */
export default function MagneticButton(props: MagneticProps) {
  const { children, className = '', strength = 0.2, ariaLabel, title } = props;
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [ripple, setRipple] = useState<RippleState | null>(null);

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

  const spawnRipple = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.9;
    const id = Date.now();
    setRipple({
      id,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      size,
    });
    window.setTimeout(() => {
      setRipple((prev) => (prev?.id === id ? null : prev));
    }, 620);
  };

  const motionStyle = prefersReducedMotion ? undefined : { x, y };
  const rippleEl = ripple ? (
    <span
      key={ripple.id}
      className="btn-ripple-circle"
      style={{
        left: ripple.x,
        top: ripple.y,
        width: ripple.size,
        height: ripple.size,
      }}
      aria-hidden="true"
    />
  ) : null;

  const baseClass = `btn-shimmer relative overflow-hidden transition-[background-color,color,border-color,box-shadow] duration-300 hover:shadow-[0_12px_28px_rgba(244,197,66,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542] focus-visible:ring-offset-2 ${className}`;

  if (props.as === 'button') {
    return (
      <motion.button
        ref={ref}
        type={props.type ?? 'button'}
        onClick={(e) => {
          spawnRipple(e);
          props.onClick?.();
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={motionStyle}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96, y: 0 }}
        transition={{ type: 'spring', stiffness: 380, damping: 24 }}
        aria-label={ariaLabel}
        title={title}
        className={baseClass}
      >
        {rippleEl}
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
      onClick={(e) => {
        spawnRipple(e);
        props.onClick?.();
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={motionStyle}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96, y: 0 }}
      transition={{ type: 'spring', stiffness: 380, damping: 24 }}
      aria-label={ariaLabel}
      title={title}
      className={baseClass}
    >
      {rippleEl}
      {children}
    </motion.a>
  );
}
