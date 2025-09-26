'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, MessageCircle, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdvancedVideoBackground from './AdvancedVideoBackground';
import PromoText from './PromoText';

interface HeroSectionProps {
  onCartOpen: () => void;
}

export default function HeroSection({ onCartOpen }: HeroSectionProps) {
  console.log('🚀 HERO SECTION MOUNTED - NEW VERSION WITH YELLOW TEXT AND PROMO!!! 🚀');
  
  return (
    <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-1">
        <AdvancedVideoBackground
          interval={6000}
          className="h-[70vh]"
        />
      </div>
      
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-[200] text-center text-white px-6 py-10 rounded-xl bg-black/50 backdrop-blur-md border border-white/10"
        role="main"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-black mb-4 text-yellow-300 [text-shadow:_6px_6px_12px_rgb(0_0_0_/_90%),_3px_3px_6px_rgb(0_0_0_/_100%)]"
          style={{
            transform: 'perspective(500px) rotateX(20deg)',
            fontWeight: '900',
            textTransform: 'uppercase',
            letterSpacing: '2px',
          }}
        >
          {"WARUNG ADIT".split('').map((letter, index) => (
            <motion.span
              key={index}
              initial={{ 
                opacity: 0, 
                y: 50, 
                rotateX: 0,
                rotateY: 0,
                rotateZ: 0,
                scale: 0.5
              }}
              animate={{ 
                opacity: 1, 
                y: 0, 
                rotateX: 360,
                rotateY: 360,
                rotateZ: [0, 180, 360],
                scale: 1
              }}
              transition={{ 
                duration: 2, 
                delay: index * 0.1 + 0.2,
                repeat: Infinity,
                repeatDelay: 3,
                ease: "easeInOut"
              }}
              className="inline-block"
              style={{
                textShadow: '6px 6px 12px rgba(0,0,0,0.8), 3px 3px 6px rgba(0,0,0,1)',
                display: 'inline-block',
              }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl mb-8 text-white [text-shadow:_2px_2px_4px_rgb(0_0_0_/_90%),_1px_1px_1px(rgb(0_0_0_/_100%))]"
        >
          Sembako Berkualitas, Harga Terjangkau
        </motion.p>
        
        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-8 space-y-3"
        >
          <p className="text-lg flex items-center justify-center gap-2 text-white font-black [text-shadow:_2px_2px_4px_rgb(0_0_0_/_90%),_1px_1px_1px(rgb(0_0_0_/_100%))]">
            <Phone className="w-5 h-5" />
            0851-5069-0994
          </p>
          <p className="text-lg flex items-center justify-center gap-2 text-white font-black [text-shadow:_2px_2px_4px_rgb(0_0_0_/_90%),_1px_1px_1px(rgb(0_0_0_/_100%))]">
            <Mail className="w-5 h-5" />
            qimonk1989@gmail.com
          </p>
        </motion.div>
        
        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
          role="group"
          aria-label="Aksi utama"
        >
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-full px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            aria-label="Mulai berbelanja sekarang"
          >
            Belanja Sekarang
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="bg-white/20 hover:bg-white/30 text-white border-white font-semibold rounded-full px-8 py-3 text-lg backdrop-blur-sm transition-all duration-300"
            onClick={onCartOpen}
            aria-label="Lihat keranjang belanja"
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            Keranjang
          </Button>
          <Button
            size="lg"
            className="bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            onClick={() => window.open('https://wa.me/6285150690994?text=Halo%20Warung%20Adit,%20saya%20mau%20bertanya%20tentang%20produk%20yang%20tersedia.', '_blank')}
            aria-label="Chat via WhatsApp"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            WhatsApp
          </Button>
        </motion.div>
      </motion.div>

      {/* Promo Text Animation */}
      <PromoText />
    </section>
  );
}