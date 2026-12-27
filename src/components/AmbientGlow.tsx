interface AmbientGlowProps {
  position?: 'top-right' | 'bottom-left' | 'top-left' | 'center';
  slow?: boolean;
}

const POSITION_MAP = {
  'top-right': '-right-24 -top-20',
  'bottom-left': '-left-24 -bottom-20',
  'top-left': '-left-24 -top-20',
  center: 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
};

/**
 * Slow-moving soft radial golden glow orb adding subtle atmospheric depth
 * without introducing lines behind images. GPU transform & opacity only.
 */
export default function AmbientGlow({
  position = 'top-right',
  slow = false,
}: AmbientGlowProps) {
  return (
    <div
      className={`pointer-events-none absolute ${POSITION_MAP[position]} h-64 w-64 rounded-full sm:h-80 sm:w-80 ${
        slow ? 'ambient-orb-slow' : 'ambient-orb'
      }`}
      style={{
        background:
          'radial-gradient(circle, rgba(244, 197, 66, 0.22) 0%, rgba(244, 197, 66, 0.08) 42%, rgba(255, 255, 255, 0) 74%)',
      }}
      aria-hidden="true"
    />
  );
}
