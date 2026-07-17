import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from './MagneticButton';
import { useCart } from '../context/CartContext';

const ingredients = {
  crusts: [
    { id: 'thin', name: 'Thin & Crispy', price: 0 },
    { id: 'stuffed', name: 'Cheese Stuffed', price: 400 },
    { id: 'pan', name: 'Deep Pan', price: 200 },
  ],
  sauces: [
    { id: 'tomato', name: 'San Marzano Tomato', color: '#c4281c' },
    { id: 'bbq', name: 'Smoky BBQ', color: '#3d1c04' },
    { id: 'white', name: 'Garlic Parmesan', color: '#f5f5dc' },
  ],
  cheeses: [
    { id: 'mozzarella', name: 'Fresh Mozzarella', price: 0 },
    { id: 'vegan', name: 'Vegan Cheese', price: 0 },
    { id: 'extra', name: 'Extra Cheese (+Rs 200)', price: 200 },
  ],
  toppings: [
    { id: 'pepperoni', name: 'Pepperoni', color: '#a32a18', price: 150 },
    { id: 'mushrooms', name: 'Wild Mushrooms', color: '#8b7e66', price: 150 },
    { id: 'basil', name: 'Fresh Basil', color: '#2d5a27', price: 150 },
    { id: 'olives', name: 'Black Olives', color: '#000000', price: 150 },
  ]
};

export default function Builder() {
  const [activeTab, setActiveTab] = useState<'crusts' | 'sauces' | 'cheeses' | 'toppings'>('crusts');
  const [selection, setSelection] = useState({
    crusts: 'thin',
    sauces: 'tomato',
    cheeses: 'mozzarella',
    toppings: [] as string[]
  });
  const { addToCart } = useCart();

  const calculateTotal = () => {
    let base = 1800;
    const crust = ingredients.crusts.find(c => c.id === selection.crusts);
    if (crust?.price) base += crust.price;
    const cheese = ingredients.cheeses.find(c => c.id === selection.cheeses);
    if (cheese?.price) base += cheese.price;
    base += selection.toppings.length * 150;
    return base;
  };

  const handleAddToCart = () => {
    const crust = ingredients.crusts.find(c => c.id === selection.crusts)?.name;
    const sauce = ingredients.sauces.find(c => c.id === selection.sauces)?.name;
    const cheese = ingredients.cheeses.find(c => c.id === selection.cheeses)?.name;
    const toppingNames = selection.toppings.map(tId => ingredients.toppings.find(t => t.id === tId)?.name).join(', ');
    
    addToCart({
      id: `custom-${Date.now()}`,
      name: 'Custom Masterpiece',
      price: calculateTotal(),
      quantity: 1,
      details: `${crust}, ${sauce}, ${cheese}${toppingNames ? `, ${toppingNames}` : ''}`
    });
  };

  const toggleTopping = (id: string) => {
    setSelection(prev => ({
      ...prev,
      toppings: prev.toppings.includes(id) 
        ? prev.toppings.filter(t => t !== id)
        : [...prev.toppings, id]
    }));
  };

  return (
    <section className="py-32 px-4 md:px-8 bg-pizza-darker relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pizza-orange/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col xl:flex-row gap-16 items-center">
        {/* Left: Interactive 3D Preview (Simulated) */}
        <div className="w-full xl:w-1/2 h-[500px] md:h-[700px] relative flex items-center justify-center perspective-[1000px]">
          <motion.div 
            className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px]"
            animate={{ 
              rotateX: [60, 62, 60], 
              rotateZ: [45, 48, 45],
              y: [0, -15, 0]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ rotateZ: 30, scale: 1.05, transition: { duration: 0.5 } }}
          >
            {/* Base Wood Board */}
            <motion.div className="absolute inset-0 rounded-full bg-[#8b5a2b] shadow-2xl translate-z-[-20px] border-[10px] border-[#6b4423]" />
            
            {/* Crust */}
            <motion.div 
              className="absolute inset-4 rounded-full bg-[#e6c280] shadow-inner"
              animate={{ 
                scale: selection.crusts === 'stuffed' ? 1.05 : selection.crusts === 'thin' ? 0.95 : 1,
                borderWidth: selection.crusts === 'stuffed' ? 30 : 15,
                borderColor: '#cda869'
              }}
            />

            {/* Sauce */}
            <AnimatePresence mode="wait">
              <motion.div 
                key={selection.sauces}
                className="absolute inset-10 rounded-full opacity-90"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.9 }}
                exit={{ scale: 0, opacity: 0 }}
                style={{ backgroundColor: ingredients.sauces.find(s => s.id === selection.sauces)?.color }}
              />
            </AnimatePresence>

            {/* Cheese */}
            <motion.div 
              className="absolute inset-12 rounded-full bg-[#fff5d1] opacity-80 backdrop-blur-sm"
              animate={{ opacity: selection.cheeses === 'extra' ? 1 : 0.8 }}
            />

            {/* Toppings (Simulated via dots for now, normally would use SVG or PNGs) */}
            <div className="absolute inset-12 rounded-full overflow-hidden">
              <AnimatePresence>
                {selection.toppings.map(toppingId => {
                  const topping = ingredients.toppings.find(t => t.id === toppingId);
                  return (
                    <motion.div
                      key={toppingId}
                      initial={{ y: -500, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute inset-0 flex flex-wrap gap-4 p-8 justify-center items-center"
                    >
                      {[...Array(12)].map((_, i) => (
                        <div 
                          key={i} 
                          className="w-8 h-8 rounded-full shadow-lg"
                          style={{ 
                            backgroundColor: topping?.color,
                            transform: `rotate(${Math.random() * 360}deg) scale(${Math.random() * 0.5 + 0.5})`,
                            borderRadius: toppingId === 'basil' ? '50% 0 50% 0' : '50%'
                          }}
                        />
                      ))}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
            
            {/* Steam */}
             <motion.div 
              className="absolute inset-0 bg-white/5 blur-xl rounded-full"
              animate={{ y: [-10, -50], opacity: [0, 0.5, 0], scale: [1, 1.2] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </div>

        {/* Right: Controls */}
        <div className="w-full xl:w-1/2 flex flex-col gap-8 z-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter mb-2">Masterpiece <span className="text-pizza-orange not-italic">Creator</span></h2>
            <p className="text-white/60 font-light">Design your perfect slice in 3D. Watch it come to life.</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 border-b border-white/10 pb-4 overflow-x-auto hide-scrollbar">
            {(Object.keys(ingredients) as Array<keyof typeof ingredients>).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-[10px] font-sans uppercase tracking-[0.2em] font-bold whitespace-nowrap transition-colors px-2 ${activeTab === tab ? 'text-pizza-orange' : 'text-white/40 hover:text-white'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Options */}
          <div className="grid grid-cols-2 gap-4 min-h-[200px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="col-span-2 grid grid-cols-2 gap-4"
              >
                {ingredients[activeTab].map((item: any) => {
                  const isSelected = activeTab === 'toppings' 
                    ? selection.toppings.includes(item.id)
                    : selection[activeTab as keyof typeof selection] === item.id;

                  return (
                    <motion.button
                      key={item.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        if (activeTab === 'toppings') toggleTopping(item.id);
                        else setSelection(prev => ({ ...prev, [activeTab]: item.id }));
                      }}
                      className={`p-6 rounded-2xl glass transition-all duration-300 text-left ${isSelected ? 'border-pizza-orange bg-pizza-orange/10 box-glow' : 'hover:bg-white/5'}`}
                    >
                      <h4 className="font-serif italic font-black text-lg">{item.name}</h4>
                      {item.price !== undefined && <p className="text-pizza-orange font-sans font-semibold text-xs tracking-widest uppercase mt-2">{item.price === 0 ? 'Included' : `+Rs ${item.price}`}</p>}
                    </motion.button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-between">
            <div>
              <p className="text-[10px] opacity-40 uppercase tracking-[0.3em] font-bold mb-1">Total Value</p>
              <motion.p 
                key={calculateTotal()}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-serif italic font-black"
              >
                Rs {calculateTotal().toLocaleString()}
              </motion.p>
            </div>
            <MagneticButton variant="primary" className="px-12" onClick={handleAddToCart}>Add to Cart</MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
