'use client';

import { useEffect, useState } from 'react';

export default function PromoText() {
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    console.log('🎯🎯🎯 PROMO TEXT COMPONENT MOUNTED - NEW VERSION!!! 🎯🎯🎯');
    
    let animationFrame: number;
    let startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = (elapsed % 8000) / 8000; // 8 second cycle
      
      // Calculate position - moving across screen
      const screenWidth = window.innerWidth;
      const x = 50 + (screenWidth - 200) * progress;
      const y = window.innerHeight - 150; // Fixed height from bottom
      
      setPosition({ x, y });
      
      // Flashing effect
      setIsVisible(Math.floor(elapsed / 500) % 2 === 0);
      
      animationFrame = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <div 
      className={`fixed z-[9999] pointer-events-none transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-70'}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <div className="text-center">
        {/* Main PROMO text - BIGGER AND BOLDER */}
        <div className="text-8xl md:text-9xl font-black text-red-600 mb-2 animate-pulse"
             style={{
               textShadow: '6px 6px 12px rgba(0,0,0,0.9), 3px 3px 6px rgba(0,0,0,1)',
               transform: 'perspective(500px) rotateX(15deg)',
             }}>
          PROMO
        </div>
        
        {/* Discount text - BIGGER AND BOLDER */}
        <div className="text-6xl md:text-7xl font-black text-yellow-400 animate-bounce"
             style={{
               textShadow: '5px 5px 10px rgba(0,0,0,0.9), 2px 2px 4px rgba(0,0,0,1)',
               transform: 'perspective(500px) rotateX(10deg)',
             }}>
          DISKON!
        </div>
        
        {/* Additional text */}
        <div className="text-3xl md:text-4xl font-bold text-white mt-2"
             style={{
               textShadow: '3px 3px 6px rgba(0,0,0,0.9), 1px 1px 2px rgba(0,0,0,1)',
             }}>
          Harga Terbaik!
        </div>
      </div>
    </div>
  );
}