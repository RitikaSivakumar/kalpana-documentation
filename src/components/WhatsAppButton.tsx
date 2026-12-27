import { motion } from 'framer-motion';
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
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      className="wa-pulse-ring fixed bottom-5 right-5 z-40 group flex items-center gap-2 rounded-full border-2 border-[#F4C542] bg-[#B5123A] px-4 py-3 text-[#FFFFFF] shadow-elevated transition-colors hover:bg-[#790D26]"
    >
      <MessageCircle className="h-5 w-5 text-[#F4C542]" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide">{tooltip}</span>
    </motion.a>
  );
}
