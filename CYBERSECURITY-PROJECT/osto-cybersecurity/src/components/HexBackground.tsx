import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface HexBackgroundProps {
  count?: number;
  className?: string;
  color?: string;
  parallax?: boolean;
}

const HexBackground: React.FC<HexBackgroundProps> = ({
  count = 15,
  className = '',
  color = 'var(--color-cyberpunk-accent)',
  parallax = true
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  // Generate random hexagons
  const hexagons = Array.from({ length: count }).map((_, index) => {
    const size = Math.random() * 60 + 20;
    const opacity = Math.random() * 0.15 + 0.05;
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const animationDuration = Math.random() * 20 + 10;
    const animationDelay = Math.random() * 5;
    const rotationDirection = Math.random() > 0.5 ? 1 : -1;
    
    return {
      id: index,
      size,
      opacity,
      left: `${left}%`,
      top: `${top}%`,
      animationDuration,
      animationDelay,
      rotationDirection
    };
  });

  // Handle mouse movement for parallax effect
  useEffect(() => {
    if (!parallax) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      
      mouseRef.current = { x, y };
      
      // Apply parallax effect to hexagons
      const hexElements = containerRef.current.querySelectorAll('.hex-element');
      
      hexElements.forEach((el, index) => {
        const depth = parseFloat(el.getAttribute('data-depth') || '0');
        const moveX = (x - 0.5) * depth * 50;
        const moveY = (y - 0.5) * depth * 50;
        
        el.setAttribute('style', `
          transform: translate(${moveX}px, ${moveY}px);
          transition: transform 0.5s ease-out;
        `);
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [parallax]);

  return (
    <div 
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
    >
      {hexagons.map((hex) => {
        const depth = Math.random() * 0.5 + 0.1;
        
        return (
          <motion.div
            key={hex.id}
            className="hex-element absolute"
            data-depth={depth}
            style={{
              left: hex.left,
              top: hex.top,
              opacity: hex.opacity,
            }}
            animate={{
              y: [0, 20, 0],
              rotate: [0, 360 * hex.rotationDirection],
            }}
            transition={{
              y: {
                repeat: Infinity,
                duration: hex.animationDuration,
                ease: 'easeInOut',
                delay: hex.animationDelay,
              },
              rotate: {
                repeat: Infinity,
                duration: hex.animationDuration * 2,
                ease: 'linear',
                delay: hex.animationDelay,
              },
            }}
          >
            <svg
              width={hex.size}
              height={hex.size}
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M50 0L93.3 25V75L50 100L6.7 75V25L50 0Z"
                stroke={color}
                strokeWidth="1"
                fill="transparent"
              />
              <path
                d="M50 10L83.3 30V70L50 90L16.7 70V30L50 10Z"
                stroke={color}
                strokeWidth="0.5"
                strokeDasharray="5,5"
                fill="transparent"
              />
            </svg>
          </motion.div>
        );
      })}
    </div>
  );
};

export default HexBackground;