import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_CONTACT } from '../data/translations';
import type { SoundEffect } from '../hooks/useSound';

interface WhatsAppButtonProps {
  message: string;
  tooltip: string;
  onPlaySound?: (effect: SoundEffect) => void;
}

export default function WhatsAppButton({
  message,
  tooltip,
  onPlaySound,
}: WhatsAppButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const url = `https://wa.me/${BUSINESS_CONTACT.primaryWhatsapp}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={tooltip}
      title={tooltip}
      onClick={() => onPlaySound?.('whatsapp')}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.06, y: -2 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
      className="wa-pulse-ring group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border-2 border-[#F4C542] bg-[#B5123A] px-4 py-3 text-[#FFFFFF] shadow-elevated transition-all duration-300 hover:bg-[#790D26] hover:shadow-[0_14px_32px_rgba(121,13,38,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542] focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5 text-[#F4C542] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
      <span className="hidden text-xs font-semibold tracking-wide sm:inline">{tooltip}</span>
    </motion.a>
  );
}
