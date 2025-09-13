import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheckIcon } from '@heroicons/react/24/outline';

interface CyberpunkLoadingProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
}

const CyberpunkLoading: React.FC<CyberpunkLoadingProps> = ({
  size = 'md',
  text,
  className = ''
}) => {
  // Size mappings
  const sizeMap = {
    sm: {
      outer: 'h-12 w-12',
      inner: 'h-8 w-8',
      icon: 'h-4 w-4',
      text: 'text-xs'
    },
    md: {
      outer: 'h-20 w-20',
      inner: 'h-14 w-14',
      icon: 'h-6 w-6',
      text: 'text-sm'
    },
    lg: {
      outer: 'h-32 w-32',
      inner: 'h-24 w-24',
      icon: 'h-10 w-10',
      text: 'text-base'
    }
  };

  const selectedSize = sizeMap[size];

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div className={`relative ${selectedSize.outer}`}>
        {/* Outer rotating ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyberpunk-accent border-r-cyberpunk-accent/50"
          animate={{ rotate: 360 }}
          transition={{ 
            duration: 3, 
            ease: "linear", 
            repeat: Infinity,
          }}
        />
        
        {/* Middle rotating ring (opposite direction) */}
        <motion.div
          className={`absolute inset-0 m-auto ${selectedSize.inner} rounded-full border-2 border-transparent border-b-cyberpunk-neon border-l-cyberpunk-neon/50`}
          animate={{ rotate: -360 }}
          transition={{ 
            duration: 2, 
            ease: "linear", 
            repeat: Infinity,
          }}
        />
        
        {/* Inner pulsing shield */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="bg-cyberpunk-900 rounded-full p-2 shadow-glow"
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{ 
              duration: 2, 
              ease: "easeInOut", 
              repeat: Infinity,
            }}
          >
            <ShieldCheckIcon className={`${selectedSize.icon} text-cyberpunk-accent`} />
          </motion.div>
        </div>
        
        {/* Glowing dots around the circle */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((degree, index) => (
          <motion.div 
            key={index}
            className="absolute w-1.5 h-1.5 rounded-full bg-cyberpunk-accent"
            style={{
              top: '50%',
              left: '50%',
              transform: `rotate(${degree}deg) translate(calc(${selectedSize.outer.split(' ')[1].replace('w-', '')}px / 2 - 3px), 0) rotate(-${degree}deg)`,
              transformOrigin: 'center'
            }}
            animate={{ 
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.2, 0.8]
            }}
            transition={{ 
              duration: 2, 
              ease: "easeInOut", 
              repeat: Infinity,
              delay: index * 0.25
            }}
          />
        ))}
      </div>
      
      {text && (
        <motion.p 
          className={`mt-4 ${selectedSize.text} text-cyberpunk-200 font-mono`}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ 
            duration: 2, 
            ease: "easeInOut", 
            repeat: Infinity,
          }}
        >
          {text}
        </motion.p>
      )}
    </div>
  );
};

export default CyberpunkLoading;