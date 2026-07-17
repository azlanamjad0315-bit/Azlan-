import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import MagneticButton from './MagneticButton';
import { Flame, Clock, Star, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';

const menuItems = [
  {
    id: 1,
    name: 'The Royal Pepperoni',
    desc: 'Double pepperoni, san marzano tomato sauce, fresh mozzarella, hot honey drizzle.',
    price: 'Rs 2,400',
    rating: '4.9',
    time: '15m',
    calories: '850',
    spice: 'Medium',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Truffle Mushroom',
    desc: 'Roasted wild mushrooms, truffle cream base, fior di latte, fresh thyme.',
    price: 'Rs 2,800',
    rating: '4.8',
    time: '18m',
    calories: '720',
    spice: 'Mild',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Spicy Chicken Tikka',
    desc: 'Charcoal grilled chicken tikka, jalapeños, red onions, signature spicy sauce.',
    price: 'Rs 2,200',
    rating: '5.0',
    time: '20m',
    calories: '910',
    spice: 'Hot',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Classic Margherita',
    desc: 'Simple perfection. San marzano sauce, fresh mozzarella, basil, extra virgin olive oil.',
    price: 'Rs 1,800',
    rating: '4.7',
    time: '12m',
    calories: '680',
    spice: 'Mild',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1000&auto=format&fit=crop',
  }
];

export default function Menu() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="menu" ref={containerRef} className="py-32 px-4 md:px-8 bg-pizza-dark relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div>
            <motion.h2 
              className="text-5xl md:text-7xl font-black italic tracking-tighter text-white mb-4"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              Signature <span className="text-pizza-orange not-italic">Slices</span>
            </motion.h2>
            <motion.p 
              className="text-white/80 text-lg md:text-xl max-w-xl font-light"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Hand-stretched dough, fermented for 72 hours. Baked in a 900° wood-fired oven for exactly 90 seconds.
            </motion.p>
          </div>
          <MagneticButton variant="glass">View Full Menu</MagneticButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {menuItems.map((item, index) => (
            <MenuItemCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuItemCard({ item, index }: { item: any, index: number, key?: any }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  });
  const { addToCart } = useCart();

  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleAdd = () => {
    const numPrice = parseInt(item.price.replace(/\D/g, ''));
    addToCart({
      id: item.id.toString(),
      name: item.name,
      price: numPrice,
      quantity: 1,
      image: item.image,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      style={{ y, opacity }}
      className="group relative rounded-3xl overflow-hidden glass-dark p-6 transition-all duration-500 hover:bg-white/[0.08] hover:box-glow"
    >
      <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden mb-6">
        {/* Glow effect behind image */}
        <div className="absolute inset-0 bg-pizza-orange/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        
        <motion.div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${item.image})` }}
          whileHover={{ scale: 1.2, rotateZ: 5 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <div className="glass px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 backdrop-blur-md bg-black/40">
            <Star className="w-3 h-3 text-pizza-yellow fill-pizza-yellow" />
            {item.rating}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-start gap-4">
          <h3 className="text-2xl md:text-3xl font-serif italic font-black text-white group-hover:text-pizza-orange transition-colors">
            {item.name}
          </h3>
          <span className="text-2xl md:text-3xl font-serif font-black text-white">{item.price}</span>
        </div>

        <p className="text-white/60 font-light text-sm md:text-base leading-relaxed h-16">
          {item.desc}
        </p>

        <div className="flex items-center gap-4 text-xs md:text-sm text-gray-500 my-4 border-t border-white/10 pt-4">
          <div className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-pizza-orange" /> {item.time}</div>
          <div className="flex items-center gap-1.5"><Flame className="w-4 h-4 text-pizza-orange" /> {item.calories} cal</div>
          <div className="flex items-center gap-1.5"><Info className="w-4 h-4 text-pizza-orange" /> {item.spice}</div>
        </div>

        <MagneticButton 
          variant="primary" 
          className="w-full py-4 rounded-xl text-lg mt-2"
          onClick={handleAdd}
        >
          Add to Cart
        </MagneticButton>
      </div>
    </motion.div>
  );
}
