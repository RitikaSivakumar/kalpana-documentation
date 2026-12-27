import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import type { SoundEffect } from '../hooks/useSound';

interface BackToTopButtonProps {
  label: string;
  onPlaySound?: (effect: SoundEffect) => void;
}

export default function BackToTopButton({ label, onPlaySound }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => {
            onPlaySound?.('click');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label={label}
          title={label}
          className="group fixed bottom-[4.75rem] right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#F4C542] bg-[#FFFFFF] text-[#790D26] shadow-soft transition-all duration-300 hover:bg-[#F4C542] hover:text-[#282323] hover:shadow-[0_10px_24px_rgba(244,197,66,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C542] focus-visible:ring-offset-2 sm:bottom-5 sm:right-48"
        >
          <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
