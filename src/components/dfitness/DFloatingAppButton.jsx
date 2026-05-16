import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.dfitnesskezmarok&hl=sk';
const APP_STORE = 'https://apps.apple.com/sk/app/d-fitness-ke%C5%BEmarok/id6532579595?l=sk';

function AppleIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.18 23.76a2.2 2.2 0 0 1-1.07-1.98V2.22A2.2 2.2 0 0 1 3.18.24l11.59 11.76-11.59 11.76zM20.5 13.4l-3.03 1.73-2.55-2.59 2.55-2.59L20.5 11.6a1.3 1.3 0 0 1 0 1.8zM5.16 1.19l10.53 10.69L13.1 14.5 5.16 1.19zm0 21.62L13.1 9.5l2.59 2.62L5.16 22.81z"/>
    </svg>
  );
}

export default function DFloatingAppButton() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => { if (window.scrollY > 400) setVisible(true); else setVisible(false); };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2"
        >
          <div className="flex flex-col sm:flex-row gap-2 bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl p-2 shadow-[0_0_30px_rgba(0,0,0,0.6)]">
            <a
              href={PLAY_STORE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 bg-primary text-white font-bold text-xs rounded-xl hover:bg-primary/80 hover:shadow-[0_0_20px_rgba(180,30,20,0.6)] transition-all active:scale-95"
            >
              <PlayIcon />
              <span className="hidden sm:inline whitespace-nowrap">Google Play</span>
            </a>
            <a
              href={APP_STORE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 bg-white text-black font-bold text-xs rounded-xl hover:bg-white/90 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] transition-all active:scale-95"
            >
              <AppleIcon />
              <span className="hidden sm:inline whitespace-nowrap">App Store</span>
            </a>
          </div>
          <button
            onClick={() => setDismissed(true)}
            className="w-7 h-7 rounded-full bg-black/80 border border-white/15 flex items-center justify-center text-white/50 hover:text-white transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}