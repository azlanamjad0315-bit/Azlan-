import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function CinematicAbout() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.1, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  // A cinematic kitchen image (can act as a video placeholder)
  const kitchenImageUrl = "https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=2000&auto=format&fit=crop";

  return (
    <section ref={containerRef} className="relative h-[150vh] bg-pizza-darker">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        <motion.div 
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${kitchenImageUrl})`, scale, opacity }}
        >
          {/* Overlay to darken */}
          <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-pizza-darker via-transparent to-pizza-darker" />
        </motion.div>

        <motion.div 
          className="relative z-10 max-w-5xl mx-auto px-4 text-center flex flex-col items-center"
          style={{ y: y1 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-24 h-24 rounded-full border border-pizza-orange/30 flex items-center justify-center mb-8 bg-black/40 backdrop-blur-md"
          >
            <span className="font-serif italic font-black text-4xl text-pizza-orange">EST.</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-[90px] font-black font-serif italic uppercase tracking-tighter mb-8 leading-none">
            The Art of <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-pizza-yellow to-pizza-red text-glow not-italic">Fire & Flour</span>
          </h2>
          
          <p className="text-xl md:text-3xl font-light text-white/80 max-w-3xl leading-relaxed font-sans">
            Our master pizzaiolos learned in the heart of Napoli. We don't just bake pizza; we forge it in fire, honoring traditions that span generations.
          </p>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            <StatBox number="900°" label="Oven Temperature" delay={0.2} />
            <StatBox number="72h" label="Dough Fermentation" delay={0.4} />
            <StatBox number="90s" label="Baking Time" delay={0.6} />
          </div>
        </motion.div>

        {/* Floating Embers specific to this section */}
        <div className="absolute inset-0 z-20 pointer-events-none mix-blend-screen">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-pizza-orange blur-[2px]"
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: window.innerHeight,
                  opacity: 0,
                }}
                animate={{
                  y: -100,
                  x: `+=${Math.random() * 300 - 150}`,
                  opacity: [0, 1, 0],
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
      </div>
    </section>
  );
}

function StatBox({ number, label, delay }: { number: string, label: string, delay: number }) {
  return (
    <motion.div 
      className="glass p-8 rounded-3xl flex flex-col items-center justify-center relative overflow-hidden group"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-pizza-orange/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="text-6xl font-black font-serif italic text-white mb-3">{number}</span>
      <span className="text-pizza-orange tracking-[0.2em] font-sans font-bold uppercase text-[10px]">{label}</span>
    </motion.div>
  )
}
