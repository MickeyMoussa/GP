'use client';

import { useEffect, useRef } from 'react';

type Particle = {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
};

export default function BackgroundParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particles = useRef<Particle[]>([]);
  const animationIdRef = useRef<number | null>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas to full screen
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createParticles();
    };
    
    // Create particles with NEW primary pink color
    const createParticles = () => {
      particles.current = [];
      const particleCount = Math.min(Math.floor(window.innerWidth / 15), 40); 
      
      for (let i = 0; i < particleCount; i++) {
        // Use NEW primary pink color #ec0144
        const baseOpacity = Math.random() * 0.15 + 0.05; // 0.05 to 0.2
          particles.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 12 + 9, // 9-21px particles
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          opacity: baseOpacity,
          color: `rgba(236, 1, 68, ${baseOpacity})` // NEW primary pink with varying opacity
        });
      }
    };
    
    const draw = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw and update particles
      particles.current.forEach((particle, index) => {
        // Create gradient for each particle for glow effect
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 4
        );
        gradient.addColorStop(0, particle.color);
        gradient.addColorStop(0.3, `rgba(255, 255, 255, ${particle.opacity * 0.5})`); // White layer
        gradient.addColorStop(1, 'rgba(236, 1, 68, 0)'); // NEW primary pink fade
        
        ctx.fillStyle = gradient;
        
        // Draw square instead of circle
        ctx.fillRect(
          particle.x - particle.size / 2, 
          particle.y - particle.size / 2, 
          particle.size, 
          particle.size
        );
        
        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // Wrap around screen
        if (particle.x < -particle.size) particle.x = canvas.width + particle.size;
        if (particle.x > canvas.width + particle.size) particle.x = -particle.size;
        if (particle.y < -particle.size) particle.y = canvas.height + particle.size;
        if (particle.y > canvas.height + particle.size) particle.y = -particle.size;
        
        // Add subtle pulsing effect
        particle.opacity += (Math.sin(Date.now() * 0.001 + index) * 0.01);
        particle.opacity = Math.max(0.02, Math.min(0.2, particle.opacity));
        particle.color = `rgba(236, 1, 68, ${particle.opacity})`; // NEW primary pink
      });
      
      animationIdRef.current = requestAnimationFrame(draw);
    };
    
    // Initialize
    window.addEventListener('resize', resize);
    resize();
    draw();
    
    return () => {
      window.removeEventListener('resize', resize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, []);
  
  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 z-0 pointer-events-none" 
      style={{ 
        opacity: 0.6,
        mixBlendMode: 'screen'
      }}
    />
  );
}
