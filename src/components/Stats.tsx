import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const stats = [
  { id: 1, label: 'Happy Customers', value: 50000, suffix: '+' },
  { id: 2, label: 'Pizzas Sold', value: 250000, suffix: '+' },
  { id: 3, label: 'Average Rating', value: 4.9, suffix: '★' },
  { id: 4, label: 'Years Experience', value: 10, suffix: '' },
];

export default function Statistics() {
  return (
    <section className="py-32 px-4 md:px-8 bg-pizza-dark relative z-10 border-t border-white/5 border-b">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">
        {stats.map((stat, index) => (
          <Counter key={stat.id} stat={stat} index={index} />
        ))}
      </div>
    </section>
  );
}

function Counter({ stat, index }: { stat: any, index: number, key?: any }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = stat.value;
      // if value is float (e.g. 4.9)
      const isFloat = !Number.isInteger(end);
      const duration = 2000;
      const startTime = performance.now();

      const animateCount = (currentTime: number) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // easeOutQuart
        const easeOut = 1 - Math.pow(1 - progress, 4);
        const currentCount = start + (end - start) * easeOut;

        setCount(currentCount);

        if (progress < 1) {
          requestAnimationFrame(animateCount);
        } else {
          setCount(end);
        }
      };

      requestAnimationFrame(animateCount);
    }
  }, [isInView, stat.value]);

  return (
    <motion.div 
      ref={ref}
      className="flex flex-col items-center justify-center text-center group"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
    >
      <div className="text-4xl md:text-7xl font-serif italic font-black text-white group-hover:text-pizza-orange transition-colors duration-500 mb-4">
        {Number.isInteger(stat.value) ? Math.floor(count).toLocaleString() : count.toFixed(1)}
        <span className="text-pizza-orange">{stat.suffix}</span>
      </div>
      <div className="text-[#F27D26] uppercase tracking-[0.3em] text-[10px] font-bold">
        {stat.label}
      </div>
    </motion.div>
  );
}
