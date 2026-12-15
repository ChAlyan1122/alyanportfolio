import { useEffect, useRef } from 'react';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';
import type { Theme } from '../hooks/useTheme';

interface NetworkMeshProps {
  theme: Theme;
}

interface MeshNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export function NetworkMesh({ theme }: NetworkMeshProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotionSafe();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const nodeCount = 26;
    const nodes: MeshNode[] = Array.from({ length: nodeCount }, (_, idx) => ({
      x: ((idx * 137.5) % 100) / 100,
      y: ((idx * 73.1) % 100) / 100,
      vx: ((idx % 2 === 0 ? 1 : -1) * (0.00018 + (idx % 5) * 0.00004)),
      vy: ((idx % 3 === 0 ? 1 : -1) * (0.00015 + (idx % 4) * 0.00004)),
      radius: idx % 4 === 0 ? 2.6 : 1.7,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas);
    }

    const strokeRgb = theme === 'light' ? '15, 118, 110' : '45, 212, 191';
    const nodeRgb = theme === 'light' ? '4, 120, 87' : '74, 222, 128';

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = Math.min(200, Math.max(120, width * 0.16));

      if (animate) {
        for (const node of nodes) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0.03 || node.x > 0.97) node.vx *= -1;
          if (node.y < 0.05 || node.y > 0.95) node.vy *= -1;
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        const ax = a.x * width;
        const ay = a.y * height;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const bx = b.x * width;
          const by = b.y * height;
          const dx = ax - bx;
          const dy = ay - by;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (theme === 'light' ? 0.17 : 0.22);
            ctx.strokeStyle = `rgba(${strokeRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const nx = n.x * width;
        const ny = n.y * height;
        ctx.fillStyle = `rgba(${nodeRgb}, ${theme === 'light' ? 0.36 : 0.45})`;
        ctx.beginPath();
        ctx.arc(nx, ny, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    drawFrame(false);

    if (!reduced) {
      let lastTime = performance.now();
      const loop = (now: number) => {
        if (isVisible && now - lastTime >= 32) {
          lastTime = now;
          drawFrame(true);
        }
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      observer?.disconnect();
    };
  }, [theme, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
