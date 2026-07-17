import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Receipt, ChefHat, Flame, Package, Bike, CheckCircle } from 'lucide-react';

const steps = [
  { id: 1, label: 'Order Received', icon: Receipt },
  { id: 2, label: 'Preparing', icon: ChefHat },
  { id: 3, label: 'Baking', icon: Flame },
  { id: 4, label: 'Packing', icon: Package },
  { id: 5, label: 'Out for Delivery', icon: Bike },
  { id: 6, label: 'Delivered', icon: CheckCircle },
];

export default function OrderTracker() {
  const [currentStep, setCurrentStep] = useState(1);

  // Simulate an order progressing for the sake of the demo
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= steps.length) return 1;
        return prev + 1;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-32 px-4 md:px-8 bg-pizza-dark relative z-10 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pizza-orange/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pizza-yellow/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            className="text-4xl md:text-6xl font-black font-serif italic uppercase tracking-tighter mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Live <span className="text-pizza-orange not-italic">Tracker</span>
          </motion.h2>
          <p className="text-white/60 font-light text-lg">Watch your masterpiece travel from our oven to your door.</p>
        </div>

        <div className="relative">
          {/* Progress Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 rounded-full hidden md:block" />
          <motion.div 
            className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-pizza-yellow to-pizza-orange -translate-y-1/2 rounded-full hidden md:block shadow-[0_0_15px_rgba(255,94,0,0.5)]"
            initial={{ width: '0%' }}
            animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />

          <div className="flex flex-col md:flex-row justify-between relative z-10 gap-8 md:gap-0">
            {steps.map((step, index) => {
              const isActive = index + 1 === currentStep;
              const isPast = index + 1 < currentStep;
              const Icon = step.icon;

              return (
                <div key={step.id} className="flex flex-row md:flex-col items-center gap-4 md:gap-6 relative">
                  
                  {/* Vertical Progress Line (Mobile only) */}
                  {index !== steps.length - 1 && (
                    <div className="absolute top-12 left-[1.1rem] w-[2px] h-full bg-white/10 md:hidden" />
                  )}
                  {isPast && index !== steps.length - 1 && (
                    <motion.div 
                      className="absolute top-12 left-[1.1rem] w-[2px] h-full bg-pizza-orange md:hidden shadow-[0_0_10px_rgba(255,94,0,0.5)]"
                      layoutId={`mobile-line-${step.id}`}
                    />
                  )}

                  <motion.div 
                    className={`w-10 h-10 md:w-16 md:h-16 rounded-full flex items-center justify-center shrink-0 z-10 transition-colors duration-500
                      ${isActive ? 'bg-pizza-orange box-glow-strong border-2 border-white' : 
                        isPast ? 'bg-pizza-darker border-2 border-pizza-orange text-pizza-orange' : 
                        'bg-pizza-darker border-2 border-white/20 text-white/40'}`}
                    animate={{
                      scale: isActive ? [1, 1.1, 1] : 1,
                    }}
                    transition={{
                      duration: 2,
                      repeat: isActive ? Infinity : 0,
                      ease: "easeInOut"
                    }}
                  >
                    <Icon className={`w-5 h-5 md:w-7 md:h-7 ${isActive ? 'text-white' : ''}`} />
                  </motion.div>

                  <div className="flex flex-col md:items-center mt-4 md:mt-0">
                    <h4 className={`font-serif italic font-black text-lg md:text-xl transition-colors duration-300 ${isActive || isPast ? 'text-white' : 'text-white/40'}`}>
                      {step.label}
                    </h4>
                    {isActive && (
                      <motion.span 
                        className="text-pizza-orange font-sans font-bold text-[10px] tracking-[0.2em] uppercase mt-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        In Progress...
                      </motion.span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
