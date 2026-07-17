import React from 'react';
import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';
import { MapPin, Phone, Clock, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-pizza-darker pt-32 pb-12 px-4 md:px-8 border-t border-white/5 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-pizza-orange/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <motion.div 
              className="font-serif italic text-4xl font-black tracking-tighter"
              whileHover={{ scale: 1.05 }}
            >
              PIZZA<span className="text-pizza-orange not-italic">PATRON</span>
            </motion.div>
            <p className="text-white/60 font-light leading-relaxed">
              Every slice tells a story. Crafted fresh, baked with passion, delivered hot. The ultimate cinematic pizza experience.
            </p>
            <div className="flex gap-4">
              <SocialIcon><Instagram className="w-5 h-5" /></SocialIcon>
              <SocialIcon><Twitter className="w-5 h-5" /></SocialIcon>
              <SocialIcon><Facebook className="w-5 h-5" /></SocialIcon>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[#F27D26] font-sans font-bold text-[10px] uppercase tracking-[0.3em] mb-2">Explore</h4>
            <FooterLink>Menu</FooterLink>
            <FooterLink>3D Builder</FooterLink>
            <FooterLink>Our Story</FooterLink>
            <FooterLink>Track Order</FooterLink>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[#F27D26] font-sans font-bold text-[10px] uppercase tracking-[0.3em] mb-2">Contact</h4>
            <div className="flex items-start gap-3 text-white/60 hover:text-white transition-colors cursor-pointer font-light">
              <MapPin className="w-5 h-5 shrink-0 text-pizza-orange" />
              <span>Shop #29, 1-K-7, Seema Corner,<br/>Alhasan Chowk, Near Agha Juice,<br/>Nazimabad #1 Block 1,<br/>Karachi, Pakistan</span>
            </div>
            <div className="flex items-center gap-3 text-white/60 hover:text-white transition-colors cursor-pointer font-light">
              <Phone className="w-5 h-5 shrink-0 text-pizza-orange" />
              <span>+92 335 5553720</span>
            </div>
          </div>

          {/* Hours */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[#F27D26] font-sans font-bold text-[10px] uppercase tracking-[0.3em] mb-2">Hours</h4>
            <div className="flex items-start gap-3 text-white/60 font-light">
              <Clock className="w-5 h-5 shrink-0 text-pizza-orange" />
              <div>
                <p className="text-white font-medium">Everyday</p>
                <p>Open till <span className="font-bold text-pizza-orange">4:00 AM</span></p>
              </div>
            </div>
            <div className="mt-4">
              <MagneticButton 
                variant="glass" 
                className="w-full"
                onClick={() => window.open(`https://wa.me/923355553720?text=${encodeURIComponent('Hi, I would like to book a table at Pizza Patron.')}`, '_blank')}
              >
                Book via WhatsApp
              </MagneticButton>
            </div>
          </div>

        </div>

        {/* Huge Bottom Text */}
        <div className="border-t border-white/5 pt-12 flex flex-col items-center">
          <motion.h1 
            className="text-[15vw] font-sans font-black text-white/5 uppercase tracking-tighter leading-none select-none pointer-events-none"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            PATRON
          </motion.h1>
          <div className="flex flex-col md:flex-row justify-between w-full text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mt-8 px-4">
            <p>&copy; 2026 PIZZA PATRON • LUXURY DINING GROUP</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <span className="hover:text-pizza-orange cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-pizza-orange cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ children }: { children: React.ReactNode }) {
  return (
    <motion.a 
      href="#"
      className="w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:text-pizza-orange hover:border-pizza-orange transition-colors magnetic"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.a>
  )
}

function FooterLink({ children }: { children: React.ReactNode }) {
  return (
    <motion.a 
      href="#"
      className="text-white/60 hover:text-pizza-orange transition-colors w-fit font-serif italic text-xl group"
      whileHover={{ x: 5 }}
    >
      {children}
      <div className="h-[1px] w-0 bg-pizza-orange group-hover:w-full transition-all duration-300 mt-1" />
    </motion.a>
  )
}
