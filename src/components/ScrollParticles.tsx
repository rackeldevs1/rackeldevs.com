import React, { useEffect, useRef } from 'react';
import { ThemeId } from '../VARIABLES';

interface ScrollParticlesProps {
  scrollYRef: React.MutableRefObject<number>;
  particleCount?: number;
  enabled?: boolean;
  theme?: ThemeId;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  baseVx: number;
  baseVy: number;
  depth: number;
  colorIndex: number;
  alpha: number;
}

const THEME_PALETTES: Record<ThemeId, string[]> = {
  blue: ['#38bdf8', '#818cf8', '#0ea5e9', '#7dd3fc', '#e2e8f0'],
  yellow: ['#facc15', '#fbbf24', '#f59e0b', '#fde047', '#fef3c7'],
  purple: ['#a855f7', '#c084fc', '#8b5cf6', '#d8b4fe', '#f3e8ff'],
};

export const ScrollParticles: React.FC<ScrollParticlesProps> = React.memo(
  ({ scrollYRef, particleCount = 32, enabled = true, theme = 'purple' }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const themeRef = useRef<ThemeId>(theme);
    themeRef.current = theme;

    useEffect(() => {
      if (!enabled) return;

      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) return;

      let width = (canvas.width = window.innerWidth);
      let height = (canvas.height = window.innerHeight);

      const handleResize = () => {
        if (!canvas) return;
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      };
      window.addEventListener('resize', handleResize, { passive: true });

      const particles: Particle[] = Array.from({ length: particleCount }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1.5,
        baseVx: (Math.random() - 0.5) * 0.3,
        baseVy: (Math.random() - 0.5) * 0.3 - 0.1,
        depth: Math.random() * 0.8 + 0.25,
        colorIndex: idx % 5,
        alpha: Math.random() * 0.35 + 0.14,
      }));

      let animationId: number;
      let lastScrollY = scrollYRef.current;
      let scrollVelocity = 0;

      const render = () => {
        ctx.clearRect(0, 0, width, height);

        const currentY = scrollYRef.current;
        const delta = currentY - lastScrollY;
        lastScrollY = currentY;
        scrollVelocity = scrollVelocity * 0.82 + delta * 0.18;

        const activePalette = THEME_PALETTES[themeRef.current] || THEME_PALETTES.blue;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.baseVx;
          p.y += p.baseVy - scrollVelocity * p.depth * 0.35;

          if (p.x < 0) p.x = width;
          else if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          else if (p.y > height) p.y = 0;

          ctx.fillStyle = activePalette[p.colorIndex];
          ctx.globalAlpha = p.alpha;
          ctx.fillRect(p.x | 0, p.y | 0, p.size, p.size);
        }

        ctx.globalAlpha = 1.0;
        animationId = requestAnimationFrame(render);
      };

      animationId = requestAnimationFrame(render);

      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationId);
      };
    }, [enabled, particleCount, scrollYRef]);

    if (!enabled) return null;

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 w-full h-full transition-opacity duration-500"
      />
    );
  }
);
