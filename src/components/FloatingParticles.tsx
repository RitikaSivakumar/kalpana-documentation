import type { CSSProperties } from 'react';

interface ParticleSpec {
  left: string;
  top: string;
  size: number;
  dur: string;
  delay: string;
  tone: 'gold' | 'red';
}

const PARTICLES: ParticleSpec[] = [
  { left: '6%', top: '76%', size: 7, dur: '11s', delay: '0s', tone: 'gold' },
  { left: '14%', top: '34%', size: 5, dur: '9s', delay: '1.2s', tone: 'gold' },
  { left: '22%', top: '82%', size: 9, dur: '13s', delay: '0.6s', tone: 'gold' },
  { left: '33%', top: '24%', size: 6, dur: '10s', delay: '2.1s', tone: 'red' },
  { left: '42%', top: '72%', size: 5, dur: '12s', delay: '1.6s', tone: 'gold' },
  { left: '51%', top: '18%', size: 8, dur: '14s', delay: '0.4s', tone: 'gold' },
  { left: '64%', top: '78%', size: 6, dur: '9.5s', delay: '2.6s', tone: 'gold' },
  { left: '72%', top: '28%', size: 5, dur: '11.5s', delay: '0.9s', tone: 'red' },
  { left: '84%', top: '74%', size: 8, dur: '13.5s', delay: '1.8s', tone: 'gold' },
  { left: '92%', top: '42%', size: 6, dur: '10.5s', delay: '0.2s', tone: 'gold' },
];

export default function FloatingParticles({ className = '' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Subtle floating decorative rings */}
      <div className="orbit-slow absolute -top-24 -left-24 h-64 w-64 rounded-full border border-[#F4C542]/25" />
      <div className="orbit-reverse absolute -bottom-28 right-[32%] h-72 w-72 rounded-full border border-dashed border-[#B5123A]/10 hidden lg:block" />

      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className={`particle-drift absolute rounded-full ${
            p.tone === 'gold' ? 'bg-[#F4C542]/65' : 'bg-[#B5123A]/20'
          }`}
          style={
            {
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              '--dur': p.dur,
              '--delay': p.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
