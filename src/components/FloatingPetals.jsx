import React, { useEffect, useRef } from 'react';

/**
 * Ambient Canvas Particle Simulation for Floating Rose & Marigold Petals.
 * Smooth 60fps canvas animation with automatic pause when tab is inactive.
 */
export const FloatingPetals = ({ density = 25, className = "" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle types: Marigold (amber/orange) & Rose (crimson/red/pink)
    const petals = [];
    const colors = [
      { fill: '#DC2626', stroke: '#991B1B' }, // Deep Rose
      { fill: '#F43F5E', stroke: '#BE123C' }, // Blush Rose
      { fill: '#F59E0B', stroke: '#D97706' }, // Marigold Yellow-Orange
      { fill: '#FBBF24', stroke: '#D97706' }, // Golden Marigold
      { fill: '#EA580C', stroke: '#C2410C' }, // Deep Saffron
    ];

    for (let i = 0; i < density; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        size: Math.random() * 10 + 8,
        speedY: Math.random() * 1.2 + 0.6,
        speedX: Math.random() * 1.5 - 0.75,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 2,
        oscillationSpeed: Math.random() * 0.03 + 0.01,
        oscillationAmp: Math.random() * 2 + 1,
        oscillationStep: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.5 + 0.4,
      });
    }

    const drawPetal = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.scale(Math.cos(p.oscillationStep), 1); // 3D tumbling effect

      ctx.beginPath();
      // Organic petal shape
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.5, p.size * 0.8, p.size * 0.5, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.5, -p.size * 0.8, -p.size * 0.5, 0, -p.size);
      ctx.closePath();

      ctx.fillStyle = p.color.fill;
      ctx.globalAlpha = p.opacity;
      ctx.fill();

      ctx.strokeStyle = p.color.stroke;
      ctx.lineWidth = 0.5;
      ctx.stroke();

      // Delicate center vein
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 0.7);
      ctx.lineTo(0, p.size * 0.7);
      ctx.strokeStyle = p.color.stroke;
      ctx.globalAlpha = p.opacity * 0.6;
      ctx.lineWidth = 0.6;
      ctx.stroke();

      ctx.restore();
    };

    let fadeFactor = 1.0;
    let frameCount = 0;
    let inSangeet = false;

    const checkSangeet = () => {
      const sangeetEl = document.getElementById('sangeet');
      if (sangeetEl) {
        const rect = sangeetEl.getBoundingClientRect();
        // Sangeet is active when it occupies the viewing window
        return rect.top <= window.innerHeight * 0.7 && rect.bottom >= window.innerHeight * 0.3;
      }
      return false;
    };

    const update = () => {
      ctx.clearRect(0, 0, width, height);

      frameCount++;
      if (frameCount % 10 === 0) {
        inSangeet = checkSangeet();
      }

      // Smoothly fade out petals when inside Sangeet section
      if (inSangeet) {
        fadeFactor = Math.max(0, fadeFactor - 0.05);
      } else {
        fadeFactor = Math.min(1, fadeFactor + 0.05);
      }

      if (fadeFactor > 0.01) {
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

          // Scale petal opacity by fadeFactor
          const originalOpacity = p.opacity;
          p.opacity = originalOpacity * fadeFactor;
          drawPetal(p);
          p.opacity = originalOpacity;
        }
      }

      animationFrameId = requestAnimationFrame(update);
    };

    update();

    return () => {
      window.removeEventListener('resize', handleResize);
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
