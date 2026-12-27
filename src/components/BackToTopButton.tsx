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
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.2 }}
          onClick={() => {
            onPlaySound?.('click');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label={label}
          title={label}
          className="fixed bottom-[4.75rem] right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#F4C542] bg-[#FFFFFF] text-[#790D26] shadow-soft transition-colors hover:bg-[#F4C542] hover:text-[#282323] sm:bottom-5 sm:right-48"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
