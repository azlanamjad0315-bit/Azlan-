import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2500;
    const interval = 25;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(newProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(onComplete, 500); // Wait a bit at 100%
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div 
        className="fixed inset-0 z-[200] bg-pizza-darker flex flex-col items-center justify-center overflow-hidden"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: '-100%' }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Background Smoke/Blur */}
        <motion.div 
          className="absolute inset-0 bg-pizza-orange/10 blur-[100px] rounded-full w-[80vw] h-[80vw] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 flex flex-col items-center">
          {/* Spinning Dough/Pizza Abstract */}
          <div className="relative w-32 h-32 md:w-48 md:h-48 mb-8">
            <motion.div 
              className="absolute inset-0 rounded-full border-4 border-white/10 border-t-pizza-orange"
              animate={{ rotateZ: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute inset-4 rounded-full border-4 border-transparent border-b-pizza-yellow opacity-70"
              animate={{ rotateZ: -360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute inset-8 rounded-full bg-pizza-orange/20 mix-blend-screen blur-md"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            
            <div className="absolute inset-0 flex items-center justify-center">
               <FlameIcon />
            </div>
          </div>

          <motion.div 
            className="font-serif italic text-5xl md:text-7xl font-black text-white mb-6"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {progress}%
          </motion.div>
          
          <h2 className="text-pizza-orange tracking-[0.3em] uppercase text-[10px] font-bold">Igniting the Oven</h2>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function FlameIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-pizza-orange">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C12 2 8 8 8 12C8 14.2091 9.79086 16 12 16C14.2091 16 16 14.2091 16 12C16 8 12 2 12 2ZM12 22C17.5228 22 22 17.5228 22 12C22 7.58172 17.5228 3 12 3C6.47715 3 2 7.58172 2 12C2 17.5228 6.47715 22 12 22Z" fill="currentColor"/>
    </svg>
  )
}
