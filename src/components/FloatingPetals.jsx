import React, { useEffect, useRef } from 'react';

/**
 * Ultra-Lightweight High-Performance Ambient Petal Canvas
 * Optimized for 60fps on low-end mobile devices & battery saving.
 */
export const FloatingPetals = ({ density = 14, className = "" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId;
    let isVisible = true;

    // Responsive density: 6 on mobile, 12 on desktop
    const isMobile = window.innerWidth < 768;
    const actualDensity = Math.min(density, isMobile ? 6 : 12);

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Track tab visibility to stop canvas RAF loops when user switches tabs
    const handleVisibility = () => {
      isVisible = document.visibilityState === 'visible';
      if (isVisible) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(update);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const colors = ['#DC2626', '#F43F5E', '#F59E0B', '#FBBF24', '#EA580C'];
    const petals = [];

    for (let i = 0; i < actualDensity; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        radiusX: Math.random() * 5 + 4,
        radiusY: Math.random() * 9 + 6,
        speedY: Math.random() * 0.9 + 0.5,
        speedX: Math.random() * 0.8 - 0.4,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        oscillationSpeed: Math.random() * 0.02 + 0.01,
        oscillationAmp: Math.random() * 1.5 + 0.5,
        oscillationStep: Math.random() * Math.PI * 2,
        color: colors[i % colors.length],
        opacity: Math.random() * 0.35 + 0.3,
      });
    }

    const drawPetal = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.beginPath();
      // Lightweight ellipse rendering replaces heavy double bezier curves & strokes
      ctx.ellipse(0, 0, p.radiusX, p.radiusY, 0, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.opacity;
      ctx.fill();
      ctx.restore();
    };

    const update = () => {
      if (!isVisible) return;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.speedY;
        p.oscillationStep += p.oscillationSpeed;
        p.x += Math.sin(p.oscillationStep) * p.oscillationAmp + p.speedX;
        p.rotation += p.rotationSpeed;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        drawPetal(p);
      }

      animationFrameId = requestAnimationFrame(update);
    };

    animationFrameId = requestAnimationFrame(update);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      cancelAnimationFrame(animationFrameId);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-20 ${className}`}
    />
  );
};
