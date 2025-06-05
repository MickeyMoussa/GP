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
      createParticles(); // Recreate particles when window resizes
    };
    
    // Create particles
    const createParticles = () => {
      particles.current = [];
      // Increase particle count for better visibility
      const particleCount = Math.min(Math.floor(window.innerWidth / 15), 40); 
      
      for (let i = 0; i < particleCount; i++) {
        // Use more visible paradise pink color
        const baseOpacity = Math.random() * 0.15 + 0.05; // 0.05 to 0.2
          particles.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 6 + 3, // 3-9px particles (much bigger)
          speedX: (Math.random() - 0.5) * 0.3, // -0.15 to 0.15
          speedY: (Math.random() - 0.5) * 0.3,
          opacity: baseOpacity,
          color: `rgba(239, 58, 93, ${baseOpacity})` // Paradise pink with varying opacity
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
          particle.x, particle.y, particle.size * 2
        );
        gradient.addColorStop(0, particle.color);
        gradient.addColorStop(1, 'rgba(239, 58, 93, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        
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
        particle.color = `rgba(239, 58, 93, ${particle.opacity})`;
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
        mixBlendMode: 'screen' // This helps the particles blend better with the background
      }}
    />
  );
}
