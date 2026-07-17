import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      setMousePosition({
        x: (e.clientX / innerWidth - 0.5) * 2, // -1 to 1
        y: (e.clientY / innerHeight - 0.5) * 2, // -1 to 1
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Use a realistic top-down pizza image
  const pizzaImageUrl = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=2000&auto=format&fit=crop";

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-pizza-darker"
    >
      {/* Dynamic Background Noise/Gradient */}
      <div className="absolute inset-0 z-0 opacity-30 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-pizza-orange/20 via-pizza-darker to-pizza-darker" />
      
      {/* 3D Pizza Container */}
      <motion.div 
        className="absolute z-10 w-[120vw] h-[120vh] md:w-[80vw] md:h-[80vw] max-w-[1000px] max-h-[1000px] pointer-events-none"
        style={{ y, opacity, scale }}
        animate={{
          rotateX: mousePosition.y * 15,
          rotateY: mousePosition.x * 15,
          x: mousePosition.x * -50,
          y: mousePosition.y * -50,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      >
        <motion.div 
          className="w-full h-full rounded-full bg-cover bg-center shadow-[0_0_100px_rgba(255,94,0,0.3)]"
          style={{ backgroundImage: `url(${pizzaImageUrl})` }}
          animate={{ rotateZ: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      {/* Floating Particles (Embers/Sparks) */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 md:w-2 md:h-2 rounded-full bg-pizza-orange blur-[1px]"
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 10,
              opacity: 0,
            }}
            animate={{
              y: [-100, -200],
              x: `+=${Math.random() * 400 - 200}`,
              opacity: [0, 1, 0.8, 0],
              scale: [0, Math.random() * 3 + 1, 0],
              rotate: Math.random() * 360,
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      {/* Foreground Content */}
      <div className="relative z-30 flex flex-col items-center justify-center text-center px-4 mix-blend-difference pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-pizza-orange font-sans font-bold tracking-[0.3em] uppercase mb-4 text-[10px] md:text-xs">Every Slice Tells a Story</h2>
        </motion.div>
        
        <motion.h1 
          className="text-7xl md:text-9xl lg:text-[110px] font-black text-white uppercase leading-[0.85] tracking-[-0.04em] mb-8 font-serif"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          Taste Beyond<br />Imagination
        </motion.h1>

        <motion.p
          className="text-lg md:text-2xl text-white/80 font-light mb-12 max-w-2xl font-sans"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          Crafted Fresh. Baked with Passion. Delivered Hot.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row gap-6 pointer-events-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <MagneticButton 
            variant="primary" 
            className="text-lg px-10 py-5"
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Order Now
          </MagneticButton>
          <MagneticButton variant="glass" className="text-lg px-10 py-5" onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>
            View Menu
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-widest text-gray-400">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 overflow-hidden">
          <motion.div 
            className="w-full h-full bg-pizza-orange"
            initial={{ y: '-100%' }}
            animate={{ y: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
