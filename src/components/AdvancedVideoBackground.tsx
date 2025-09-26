'use client';

import { useState, useEffect, useRef } from 'react';

interface AdvancedVideoBackgroundProps {
  images?: string[];
  interval?: number;
  className?: string;
  children?: React.ReactNode;
}

export default function AdvancedVideoBackground({ 
  images = [],
  interval = 6000,
  className = "",
  children 
}: AdvancedVideoBackgroundProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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
    // Preload images
    const preloadImages = backgroundImageList.map(src => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = src;
        img.onload = resolve;
        img.onerror = reject;
      });
    });

    Promise.all(preloadImages).then(() => {
      setIsLoaded(true);
    }).catch(() => {
      setIsLoaded(true); // Continue even if some images fail to load
    });

    // Set up automatic slideshow
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % backgroundImageList.length);
    }, interval);

    return () => clearInterval(timer);
  }, [interval, backgroundImageList.length]);

  const renderBackground = () => {
    return (
      <>
        {/* Automatic slideshow background */}
        <div className="relative inset-0 w-full h-full">
          {backgroundImageList.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                index === currentIndex ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `url(${image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                zIndex: 1,
              }}
            />
          ))}
        </div>
      </>
    );
  };

  return (
    <div 
      ref={containerRef}
      className={`video-background ${className}`}
    >
      {renderBackground()}
    </div>
  );
}