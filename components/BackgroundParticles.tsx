'use client';

import { useEffect, useRef } from 'react';

type PixelShard = {
  dx: number;
  dy: number;
  size: number;
  baseAlpha: number;
  flickerSpeed: number;
};

type Particle = {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  accentColor: string;
  hueShift: number;
  rotation: number;
  rotationSpeed: number;
  pixels: PixelShard[];
};

export default function BackgroundParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particles = useRef<Particle[]>([]);
  const animationIdRef = useRef<number | null>(null);
  const plusImgRef = useRef<HTMLImageElement | null>(null);
  const plusImgInfoRef = useRef({ width: 1, height: 1 });
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Preload the exact SVG mark uploaded to public
    const plusImg = new Image();
    plusImg.src = '/plus.svg';
    plusImg.onload = () => {
      plusImgInfoRef.current = {
        width: plusImg.width || 1,
        height: plusImg.height || 1,
      };
    };
    plusImgRef.current = plusImg;
    
    // Set canvas to full screen
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createParticles();
    };

    const createPixelShards = (size: number): PixelShard[] => {
      const shardCount = 5 + Math.floor(Math.random() * 4); // 5-8 shards
      const shards: PixelShard[] = [];

      for (let i = 0; i < shardCount; i++) {
        shards.push({
          dx: (Math.random() - 0.5) * size * 1.6,
          dy: (Math.random() - 0.5) * size * 1.6,
          size: Math.random() * 2 + 1,
          baseAlpha: Math.random() * 0.35 + 0.15,
          flickerSpeed: Math.random() * 0.002 + 0.001,
        });
      }

      return shards;
    };
    
    // Create particles with NEW primary pink color
    const createParticles = () => {
      particles.current = [];
      const particleCount = Math.min(Math.floor(window.innerWidth / 15), 40); 
      
      for (let i = 0; i < particleCount; i++) {
        // Use NEW primary pink color #ec0144
        const baseOpacity = Math.random() * 0.15 + 0.05; // 0.05 to 0.2
        const baseHue = 0; // lock to brand hue
        const size = Math.random() * 12 + 9;
        particles.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size, // 9-21px particles
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          opacity: baseOpacity,
          color: `rgba(${236 + baseHue}, ${1 + baseHue}, 68, ${baseOpacity})`, // NEW primary pink with slight hue shift
          accentColor: `rgba(${195 + baseHue}, ${16 + baseHue}, 255, ${baseOpacity})`,
          hueShift: baseHue,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.001,
          pixels: createPixelShards(size),
        });
      }
    };
    
    const draw = () => {
      const now = performance.now();
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw and update particles
      particles.current.forEach((particle, index) => {
        ctx.save();
        ctx.translate(particle.x, particle.y);
        particle.rotation += particle.rotationSpeed;
        ctx.rotate(particle.rotation);

        ctx.globalAlpha = particle.opacity;
        ctx.shadowBlur = particle.size * 1.5;
        ctx.shadowColor = particle.color;

        const plusImgEl = plusImgRef.current;
        if (plusImgEl && plusImgEl.complete) {
          const { width: imgW, height: imgH } = plusImgInfoRef.current;
          const aspect = imgH ? imgW / imgH : 1;
          const drawHeight = particle.size * 2;
          const drawWidth = drawHeight * aspect;
          ctx.drawImage(plusImgEl, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);
        } else {
          // Fallback draw if the asset isn't loaded yet
          const gradient = ctx.createLinearGradient(
            -particle.size, -particle.size,
            particle.size, particle.size
          );
          gradient.addColorStop(0, particle.color);
          gradient.addColorStop(1, particle.accentColor);

          ctx.fillStyle = gradient;

          const arm = particle.size * 0.35;
          ctx.beginPath();
          ctx.moveTo(-arm, -particle.size);
          ctx.lineTo(arm, -particle.size);
          ctx.lineTo(arm, -arm);
          ctx.lineTo(particle.size, -arm);
          ctx.lineTo(particle.size, arm);
          ctx.lineTo(arm, arm);
          ctx.lineTo(arm, particle.size);
          ctx.lineTo(-arm, particle.size);
          ctx.lineTo(-arm, arm);
          ctx.lineTo(-particle.size, arm);
          ctx.lineTo(-particle.size, -arm);
          ctx.lineTo(-arm, -arm);
          ctx.closePath();
          ctx.fill();
        }

        ctx.globalAlpha = 1;

        // Add pixel shards around the plus for a pixelling effect
        ctx.shadowBlur = particle.size * 0.6;
        particle.pixels.forEach((shard, shardIndex) => {
          const flicker = Math.sin(now * shard.flickerSpeed + shardIndex) * 0.25;
          const alpha = Math.max(0, Math.min(1, shard.baseAlpha + flicker));
          ctx.fillStyle = `rgba(${236 + particle.hueShift}, ${1 + particle.hueShift}, 68, ${alpha})`;
          ctx.fillRect(shard.dx, shard.dy, shard.size, shard.size);
          ctx.fillStyle = `rgba(${195 + particle.hueShift}, ${16 + particle.hueShift}, 255, ${alpha * 0.6})`;
          ctx.fillRect(shard.dx - 0.5, shard.dy - 0.5, shard.size, shard.size);
        });
        ctx.restore();

        // Update position and alpha
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // Wrap around screen
        if (particle.x < -particle.size) particle.x = canvas.width + particle.size;
        if (particle.x > canvas.width + particle.size) particle.x = -particle.size;
        if (particle.y < -particle.size) particle.y = canvas.height + particle.size;
        if (particle.y > canvas.height + particle.size) particle.y = -particle.size;
        
        // Add subtle pulsing effect
        particle.opacity += (Math.sin(now * 0.001 + index) * 0.01);
        particle.opacity = Math.max(0.02, Math.min(0.2, particle.opacity));
        particle.color = `rgba(${236 + particle.hueShift}, ${1 + particle.hueShift}, 68, ${particle.opacity})`; // NEW primary pink
        particle.accentColor = `rgba(${195 + particle.hueShift}, ${16 + particle.hueShift}, 255, ${particle.opacity})`;
      });

      // Fade particles toward the bottom for a softer exit
      ctx.save();
      const fade = ctx.createLinearGradient(0, 0, 0, canvas.height);
      fade.addColorStop(0, 'rgba(0,0,0,1)');
      fade.addColorStop(0.7, 'rgba(0,0,0,1)');
      fade.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalCompositeOperation = 'destination-in';
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
      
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
