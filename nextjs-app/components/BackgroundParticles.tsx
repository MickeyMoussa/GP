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
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas to full screen
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    // Create particles
    const createParticles = () => {
      particles.current = [];
      // Only create a few particles for subtle effect
      const particleCount = Math.min(Math.floor(window.innerWidth / 20), 25); 
      
      for (let i = 0; i < particleCount; i++) {      // Use extremely subtle pink shades, almost white
        const pinkShade = Math.floor(Math.random() * 15) + 240; // 240-255 for very light pink
        const pinkColor = `rgba(${pinkShade}, ${Math.floor(pinkShade * 0.3)}, ${Math.floor(pinkShade * 0.4)}, ${Math.random() * 0.03 + 0.005})`; // Even lower opacity
        
        particles.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5, // Small particles
          speedX: Math.random() * 0.2 - 0.1, // Very slow movement
          speedY: Math.random() * 0.2 - 0.1,
          opacity: Math.random() * 0.05 + 0.01, // Very low opacity
          color: pinkColor
        });
      }
    };
    
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw and update particles
      particles.current.forEach((particle) => {
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // Wrap around screen
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;
      });
      
      requestAnimationFrame(draw);
    };
    
    window.addEventListener('resize', resize);
    resize();
    createParticles();
    draw();
    
    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);
  
  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 z-0 pointer-events-none" 
      style={{ opacity: 0.4 }}
    />
  );
}
