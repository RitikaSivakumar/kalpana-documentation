import { useState } from 'react';
import { BUSINESS_CONTACT } from '../data/translations';

interface LogoProps {
  className?: string;
  imgClassName?: string;
  inverted?: boolean;
}

/**
 * Displays the original Kalpana Documentation logo from /images/kalpana-logo.png
 * at its exact natural aspect ratio without cropping, distortion, or recolouring.
 */
export default function Logo({
  className = 'h-12 w-auto',
  imgClassName = 'h-full w-auto object-contain',
  inverted = false,
}: LogoProps) {
  const [hasError, setHasError] = useState(false);

  if (!hasError) {
    return (
      <div
        className={`${className} flex shrink-0 items-center justify-center ${
          inverted ? 'rounded-xl bg-[#FFFFFF] px-3 py-1.5 shadow-sm' : ''
        }`}
      >
        <img
          src={BUSINESS_CONTACT.images.logo}
          alt="Kalpana Documentation Logo"
          width={400}
          height={247}
          className={imgClassName}
          draggable={false}
          onError={() => setHasError(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`${className} flex shrink-0 select-none items-center justify-center rounded-full border-2 ${
        inverted
          ? 'border-[#F4C542] bg-[#FFFFFF] text-[#790D26]'
          : 'border-[#F4C542] bg-[#FFF9ED] text-[#B5123A]'
      }`}
      aria-label="Kalpana Documentation Emblem"
    >
      <span className="font-heading px-2 text-sm font-bold tracking-tight text-[#B5123A]">
        KD
      </span>
    </div>
  );
}
