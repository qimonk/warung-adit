'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoBackgroundProps {
  type?: 'slideshow' | 'parallax' | 'zoom' | 'fade';
  images?: string[];
  interval?: number;
  className?: string;
  children?: React.ReactNode;
}

export default function VideoBackground({ 
  type = 'slideshow',
  images = [],
  interval = 5000,
  className = "",
  children 
}: VideoBackgroundProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const defaultImages = [
    '/assets/images/warung-modern-1.jpg',
    '/assets/images/warung-traditional-1.jpg',
    '/assets/images/sembako-collection-1.jpg',
    '/assets/images/packaging-process-1.jpg',
    '/assets/images/customers-shopping-1.jpg',
    '/assets/images/warung-placeholder.jpg'
  ];

  const backgroundImageList = images.length > 0 ? images : defaultImages;

  useEffect(() => {
    if (type === 'slideshow' || type === 'fade') {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % backgroundImageList.length);
      }, interval);

      return () => clearInterval(timer);
    }
  }, [type, interval, backgroundImageList.length]);

  const renderBackground = () => {
    switch (type) {
      case 'slideshow':
        return (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                backgroundImage: `url(${backgroundImageList[currentIndex]})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
          </AnimatePresence>
        );

      case 'parallax':
        return (
          <div className="absolute inset-0 overflow-hidden">
            {backgroundImageList.map((image, index) => (
              <motion.div
                key={index}
                className="absolute inset-0 w-full h-full"
                style={{
                  backgroundImage: `url(${image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  zIndex: backgroundImageList.length - index,
                }}
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 10 + index * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        );

      case 'zoom':
        return (
          <div className="absolute inset-0 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 2 }}
                className="absolute inset-0 w-full h-full"
                style={{
                  backgroundImage: `url(${backgroundImageList[currentIndex]})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
            </AnimatePresence>
          </div>
        );

      case 'fade':
        return (
          <div className="absolute inset-0">
            {backgroundImageList.map((image, index) => (
              <motion.div
                key={index}
                className="absolute inset-0 w-full h-full"
                style={{
                  backgroundImage: `url(${image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
                animate={{
                  opacity: index === currentIndex ? 1 : 0,
                }}
                transition={{
                  duration: 2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {renderBackground()}
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Content */}
      {children && (
        <div className="relative z-10">
          {children}
        </div>
      )}
    </div>
  );
}