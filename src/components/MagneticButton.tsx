import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import React, { ReactNode, useRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'glass';
}

export default function MagneticButton({ children, className, onClick, variant = 'primary' }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Magnetic pull strength
    x.set(mouseX * 0.3);
    y.set(mouseY * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variants = {
    primary: "bg-white text-black hover:bg-pizza-orange hover:text-white hover:box-glow-strong border border-white hover:border-pizza-orange font-bold text-xs tracking-widest uppercase",
    secondary: "bg-transparent text-white border border-white/20 hover:border-pizza-orange hover:text-pizza-orange font-bold text-xs tracking-widest uppercase",
    glass: "glass text-white hover:border-pizza-orange/50 hover:bg-white/10 font-bold text-xs tracking-widest uppercase"
  };

  return (
    <motion.button
      ref={ref}
      className={cn(
        "relative px-8 py-4 rounded-full transition-colors duration-300 overflow-hidden group magnetic",
        variants[variant],
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: mouseXSpring, y: mouseYSpring }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="relative z-10 font-sans">{children}</span>
      {variant === 'primary' && (
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-pizza-yellow to-pizza-orange opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ zIndex: 0 }}
        />
      )}
    </motion.button>
  );
}
