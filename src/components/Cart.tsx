import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { ShoppingBag, X, Plus, Minus } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Cart() {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, totalPrice } = useCart();

  const handleCheckout = () => {
    if (items.length === 0) {
      setIsCartOpen(false);
      return;
    }
    
    let text = 'Hi, I would like to place an order:\n\n';
    items.forEach(item => {
      text += `${item.quantity}x ${item.name} (Rs ${item.price.toLocaleString()})\n`;
      if (item.details) text += `   ${item.details}\n`;
    });
    text += `\nTotal: Rs ${totalPrice.toLocaleString()}`;
    
    window.open(`https://wa.me/923355553720?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <>
      {/* Floating Cart Button */}
      <motion.button
        className="fixed top-8 right-8 z-[100] w-14 h-14 rounded-full bg-pizza-orange text-white flex items-center justify-center shadow-[0_0_20px_rgba(242,125,38,0.4)] hover:scale-110 transition-transform"
        onClick={() => setIsCartOpen(true)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ShoppingBag className="w-6 h-6" />
        {items.length > 0 && (
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-white text-pizza-orange rounded-full flex items-center justify-center text-xs font-bold font-sans">
            {items.reduce((sum, i) => sum + i.quantity, 0)}
          </div>
        )}
      </motion.button>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-pizza-dark border-l border-white/10 z-[120] flex flex-col shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h2 className="font-serif italic font-black text-2xl">Your Order</h2>
                <button onClick={() => setIsCartOpen(false)} className="text-white/60 hover:text-white transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 hide-scrollbar">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-white/40 gap-4">
                    <ShoppingBag className="w-12 h-12 opacity-20" />
                    <p className="font-sans">Your cart is empty</p>
                  </div>
                ) : (
                  items.map(item => (
                    <div key={item.id} className="flex gap-4">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                      ) : (
                        <div className="w-20 h-20 rounded-xl bg-white/5 flex items-center justify-center text-pizza-orange font-serif italic text-xl">
                          P
                        </div>
                      )}
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h3 className="font-serif font-bold text-lg leading-tight">{item.name}</h3>
                            <button onClick={() => removeFromCart(item.id)} className="text-white/40 hover:text-pizza-orange transition-colors">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          {item.details && <p className="text-xs text-white/40 mt-1">{item.details}</p>}
                          <p className="text-pizza-orange font-bold font-sans text-sm mt-1">Rs {item.price.toLocaleString()}</p>
                        </div>
                        
                        <div className="flex items-center gap-4 mt-2">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-sans text-sm font-bold w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-6 border-t border-white/10 bg-pizza-darker">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-sans font-bold text-white/60 tracking-[0.2em] uppercase text-[10px]">Total Amount</span>
                  <span className="font-serif italic font-black text-3xl text-pizza-orange">Rs {totalPrice.toLocaleString()}</span>
                </div>
                <MagneticButton 
                  variant="primary" 
                  className="w-full py-4 text-lg"
                  onClick={handleCheckout}
                >
                  {items.length === 0 ? 'Back to Menu' : 'Checkout via WhatsApp'}
                </MagneticButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
