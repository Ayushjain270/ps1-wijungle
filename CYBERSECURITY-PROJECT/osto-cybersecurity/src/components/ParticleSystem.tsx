import React, { useRef, useEffect } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  alpha: number;
  decay: number;
}

interface ParticleSystemProps {
  count?: number;
  type?: 'shield' | 'data' | 'hex';
  className?: string;
  color?: string;
  interactive?: boolean;
}

const ParticleSystem: React.FC<ParticleSystemProps> = ({
  count = 50,
  type = 'shield',
  className = '',
  color = '#66ffaf', // Updated to use our cyber-neon color
  interactive = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const animationRef = useRef<number | undefined>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize particles
  const initParticles = (width: number, height: number) => {
    const particles: Particle[] = [];
    
    for (let i = 0; i < count; i++) {
      let particle: Particle;
      
      switch(type) {
        case 'shield':
          particle = {
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            color,
            alpha: Math.random() * 0.5 + 0.2,
            decay: 0.01
          };
          break;
        case 'data':
          particle = {
            x: Math.random() * width,
            y: -10,
            size: Math.random() * 2 + 0.5,
            speedX: (Math.random() - 0.5) * 0.2,
            speedY: Math.random() * 2 + 1,
            color,
            alpha: Math.random() * 0.7 + 0.3,
            decay: 0.005
          };
          break;
        case 'hex':
          particle = {
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 10 + 5,
            speedX: (Math.random() - 0.5) * 0.2,
            speedY: (Math.random() - 0.5) * 0.2,
            color,
            alpha: Math.random() * 0.3 + 0.1,
            decay: 0.002
          };
          break;
        default:
          particle = {
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            color,
            alpha: Math.random() * 0.5 + 0.2,
            decay: 0.01
          };
      }
      
      particles.push(particle);
    }
    
    return particles;
  };

  // Draw particles
  const drawParticles = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height);
    
    particlesRef.current.forEach((particle, index) => {
      ctx.globalAlpha = particle.alpha;
      
      if (type === 'hex') {
        drawHexagon(ctx, particle.x, particle.y, particle.size, particle.color);
      } else {
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Add glow effect
      ctx.shadowBlur = 10;
      ctx.shadowColor = particle.color;
    });
    
    ctx.globalAlpha = 1;
  };

  // Draw hexagon
  const drawHexagon = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) => {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i;
      const xPos = x + size * Math.cos(angle);
      const yPos = y + size * Math.sin(angle);
      
      if (i === 0) {
        ctx.moveTo(xPos, yPos);
      } else {
        ctx.lineTo(xPos, yPos);
      }
    }
    ctx.closePath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.stroke();
  };

  // Update particles
  const updateParticles = (width: number, height: number) => {
    particlesRef.current = particlesRef.current.map(particle => {
      // Update position
      particle.x += particle.speedX;
      particle.y += particle.speedY;
      
      // Mouse interaction
      if (interactive && mouseRef.current.active) {
        const dx = mouseRef.current.x - particle.x;
        const dy = mouseRef.current.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
          const force = 0.5 / distance;
          particle.speedX -= dx * force;
          particle.speedY -= dy * force;
          particle.alpha = Math.min(particle.alpha + 0.02, 1);
        }
      }
      
      // Boundaries check
      if (type === 'data') {
        // Data particles flow from top to bottom and reset
        if (particle.y > height) {
          particle.y = -10;
          particle.x = Math.random() * width;
        }
      } else {
        // Shield and hex particles bounce off walls
        if (particle.x < 0 || particle.x > width) {
          particle.speedX = -particle.speedX;
        }
        
        if (particle.y < 0 || particle.y > height) {
          particle.speedY = -particle.speedY;
        }
      }
      
      // Gradually reduce alpha
      particle.alpha = Math.max(particle.alpha - particle.decay, 0.1);
      
      return particle;
    });
  };

  // Animation loop
  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const width = canvas.width;
    const height = canvas.height;
    
    updateParticles(width, height);
    drawParticles(ctx, width, height);
    
    animationRef.current = requestAnimationFrame(animate);
  };

  // Handle resize
  const handleResize = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    
    if (!canvas || !container) return;
    
    const { width, height } = container.getBoundingClientRect();
    canvas.width = width;
    canvas.height = height;
    
    particlesRef.current = initParticles(width, height);
  };

  // Mouse event handlers
  const handleMouseMove = (e: MouseEvent) => {
    if (!canvasRef.current || !interactive) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    
    if (!canvas || !container) return;
    
    // Set canvas size
    handleResize();
    
    // Start animation
    animate();
    
    // Add event listeners
    window.addEventListener('resize', handleResize);
    
    if (interactive) {
      canvas.addEventListener('mousemove', handleMouseMove);
      canvas.addEventListener('mouseleave', handleMouseLeave);
    }
    
    // Cleanup
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      
      window.removeEventListener('resize', handleResize);
      
      if (interactive && canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [interactive]);

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <canvas 
        ref={canvasRef} 
        className={`absolute inset-0 ${interactive ? 'pointer-events-auto' : 'pointer-events-none'}`}
      />
    </div>
  );
};

export default ParticleSystem;