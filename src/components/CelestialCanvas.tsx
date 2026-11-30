import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  maxOpacity: number;
  color: string;
}

interface ConstellationNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export const CelestialCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Detect user preference for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Star colors inspired by celestial laboratory palette
    const colors = ['#FFFFFF', '#F3F8FF', '#5AA9FF', '#B7B8FF', '#AAB8CC'];

    // Generate static stars + floating luminous particles
    const particleCount = prefersReducedMotion ? 40 : Math.min(100, Math.floor(width / 15));
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const maxOp = Math.random() * 0.7 + 0.3;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * (prefersReducedMotion ? 0.05 : 0.25),
        speedY: (Math.random() - 0.5) * (prefersReducedMotion ? 0.05 : 0.25),
        opacity: Math.random() * maxOp,
        maxOpacity: maxOp,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Constellation nodes for celestial mesh
    const nodeCount = prefersReducedMotion ? 15 : Math.min(30, Math.floor(width / 45));
    const nodes: ConstellationNode[] = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (prefersReducedMotion ? 0.05 : 0.3),
        vy: (Math.random() - 0.5) * (prefersReducedMotion ? 0.05 : 0.3),
        radius: Math.random() * 2 + 1,
      });
    }

    // Mouse coordinates
    let mouseX = width / 2;
    let mouseY = height / 3;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let angle = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep space background gradient
      const bgGrad = ctx.createRadialGradient(
        width / 2,
        height * 0.25,
        50,
        width / 2,
        height * 0.5,
        Math.max(width, height)
      );
      bgGrad.addColorStop(0, '#071426');
      bgGrad.addColorStop(0.4, '#0B1F3A');
      bgGrad.addColorStop(0.8, '#050711');
      bgGrad.addColorStop(1, '#020308');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Celestial subtle nebula glow near top center
      const nebulaGrad = ctx.createRadialGradient(
        width * 0.5 + Math.sin(angle * 0.01) * 50,
        height * 0.2 + Math.cos(angle * 0.01) * 30,
        10,
        width * 0.5,
        height * 0.2,
        width * 0.45
      );
      nebulaGrad.addColorStop(0, 'rgba(90, 169, 255, 0.08)');
      nebulaGrad.addColorStop(0.5, 'rgba(183, 184, 255, 0.03)');
      nebulaGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = nebulaGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw and update constellation lines
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        n1.x += n1.vx;
        n1.y += n1.vy;
        if (n1.x < 0 || n1.x > width) n1.vx *= -1;
        if (n1.y < 0 || n1.y > height) n1.vy *= -1;

        // Draw node
        ctx.beginPath();
        ctx.arc(n1.x, n1.y, n1.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(90, 169, 255, 0.6)';
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 140;

          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = `rgba(90, 169, 255, ${0.18 * (1 - dist / maxDist)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Connect to mouse if close
        const mdx = n1.x - mouseX;
        const mdy = n1.y - mouseY;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 160) {
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.strokeStyle = `rgba(183, 184, 255, ${0.28 * (1 - mdist / 160)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Draw and update glowing particles / stars
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Subtle twinkle
        p.opacity += (Math.random() - 0.5) * 0.02;
        if (p.opacity < 0.1) p.opacity = 0.1;
        if (p.opacity > p.maxOpacity) p.opacity = p.maxOpacity;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      angle += 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};
