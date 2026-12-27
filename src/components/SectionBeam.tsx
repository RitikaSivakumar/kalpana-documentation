interface SectionBeamProps {
  subtle?: boolean;
  delay?: string;
}

/**
 * Lightweight GPU-only moving golden light beam gliding softly across a section background.
 */
export default function SectionBeam({ subtle = false, delay = '0s' }: SectionBeamProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="golden-beam-sweep absolute -inset-y-12 left-0 w-[32%] max-w-[420px]"
        style={{
          animationDelay: delay,
          background: subtle
            ? 'linear-gradient(90deg, transparent 0%, rgba(244, 197, 66, 0.08) 50%, transparent 100%)'
            : 'linear-gradient(90deg, transparent 0%, rgba(244, 197, 66, 0.14) 50%, transparent 100%)',
        }}
      />
    </div>
  );
}
