import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HeroImageCarousel: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // High-quality food images from Unsplash
  const foodImages = [
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80', // Delicious food spread
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1920&q=80', // Burger
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1920&q=80', // Pizza
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1920&q=80', // Salad bowl
    'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1920&q=80', // Pancakes
    'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=1920&q=80', // Donuts
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1920&q=80', // Healthy salad
  ];

  useEffect(() => {
    // Change image every 6 seconds for smoother experience
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % foodImages.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [foodImages.length]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <AnimatePresence initial={false}>
        <motion.div
          key={currentImageIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={foodImages[currentImageIndex]}
            alt="Delicious food"
            className="w-full h-full object-cover"
            style={{ imageRendering: 'crisp-edges' }}
          />
          {/* Dark overlay for text readability - NO GREEN */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-slate-800/60 to-gray-900/65" />
          {/* Subtle warm overlay - NO GREEN */}
          <div className="absolute inset-0 bg-gradient-to-t from-amber-950/25 via-transparent to-orange-950/15" />
        </motion.div>
      </AnimatePresence>

      {/* Image indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {foodImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentImageIndex
                ? 'bg-white w-8'
                : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroImageCarousel;

