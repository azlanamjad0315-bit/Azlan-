/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Builder from './components/Builder';
import CinematicAbout from './components/About';
import OrderTracker from './components/Tracker';
import Stats from './components/Stats';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import Cart from './components/Cart';
import { CartProvider } from './context/CartContext';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5, // slightly longer duration for extra smoothness
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8, // slower scroll wheel feel
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <CartProvider>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      <CustomCursor />
      <Cart />
      
      <main className="bg-pizza-darker text-white min-h-screen overflow-x-hidden selection:bg-pizza-orange selection:text-white">
        <Hero />
        <Stats />
        <CinematicAbout />
        <Menu />
        <Builder />
        <OrderTracker />
        <Gallery />
        <Footer />
      </main>
    </CartProvider>
  );
}

