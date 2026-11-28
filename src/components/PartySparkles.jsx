import React, { useEffect, useRef } from 'react';

/**
 * PartySparkles: High-energy, glamorous celebration particle system for Royal Sangeet Night.
 * Features:
 *  - Twinkling 4-point golden starbursts
 *  - Shimmering metallic disco confetti tumbling in 3D (gold, champagne, rose-gold, purple)
 *  - Floating musical notes (♪, ♫, ♬, ♩) gently rising
 *  - Soft luminous bokeh light orbs with gentle pulsation
 */
export const PartySparkles = ({ className = "" }) => {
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

    // Particle types:
    // 1. Twinkling Stars (sparkles)
    // 2. 3D Tumbling Confetti Ribbons
    // 3. Floating Musical Notes
    // 4. Glowing Bokeh Orbs

    const confettiColors = [
      '#FFD700', // Metallic Gold
      '#F5D77F', // Champagne Gold
      '#FFF4D2', // Pale Shimmer
      '#F472B6', // Rose Pink Sparkle
      '#C084FC', // Purple Disco
      '#60A5FA', // Starlight Blue
      '#FB923C', // Amber Bronze
    ];

    const musicalSymbols = ['♪', '♫', '♬', '♩'];

    const particles = [];
    const NUM_STARS = 26;
    const NUM_CONFETTI = 34;
    const NUM_NOTES = 12;
    const NUM_BOKEH = 16;

    // Initialize Twinkling Stars
    for (let i = 0; i < NUM_STARS; i++) {
      particles.push({
        type: 'star',
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 5 + 3,
        color: Math.random() > 0.3 ? '#FFF4D2' : '#FFD700',
        twinkleSpeed: Math.random() * 0.05 + 0.02,
        twinkleStep: Math.random() * Math.PI * 2,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
      });
    }

    // Initialize 3D Tumbling Confetti
    for (let i = 0; i < NUM_CONFETTI; i++) {
      particles.push({
        type: 'confetti',
        x: Math.random() * width,
        y: Math.random() * height,
        w: Math.random() * 8 + 6,
        h: Math.random() * 14 + 8,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        speedY: Math.random() * 1.5 + 0.8,
        speedX: Math.random() * 1.2 - 0.6,
        rotX: Math.random() * 360,
        rotY: Math.random() * 360,
        rotZ: Math.random() * 360,
        rotSpeedX: (Math.random() - 0.5) * 4,
        rotSpeedY: (Math.random() - 0.5) * 4,
        rotSpeedZ: (Math.random() - 0.5) * 2,
        opacity: Math.random() * 0.4 + 0.6,
      });
    }

    // Initialize Floating Musical Notes
    for (let i = 0; i < NUM_NOTES; i++) {
      particles.push({
        type: 'note',
        symbol: musicalSymbols[Math.floor(Math.random() * musicalSymbols.length)],
        x: Math.random() * width,
        y: Math.random() * height + height * 0.2,
        size: Math.random() * 12 + 14,
        color: Math.random() > 0.4 ? '#F5D77F' : '#E9D5FF',
        speedY: -(Math.random() * 0.8 + 0.4), // Float upward!
        speedX: (Math.random() - 0.5) * 0.6,
        oscillationSpeed: Math.random() * 0.04 + 0.015,
        oscillationAmp: Math.random() * 1.5 + 0.8,
        oscillationStep: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.4 + 0.5,
      });
    }

    // Initialize Bokeh Light Orbs
    for (let i = 0; i < NUM_BOKEH; i++) {
      particles.push({
        type: 'bokeh',
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 16 + 8,
        color: Math.random() > 0.5 ? '245, 215, 127' : '233, 213, 255',
        pulseSpeed: Math.random() * 0.03 + 0.01,
        pulseStep: Math.random() * Math.PI * 2,
        speedY: -(Math.random() * 0.4 + 0.2),
        speedX: (Math.random() - 0.5) * 0.3,
      });
    }

    // Draw 4-pointed Star Flare
    const drawStar = (p) => {
      p.twinkleStep += p.twinkleSpeed;
      const alpha = (Math.sin(p.twinkleStep) + 1) * 0.4 + 0.2;
      const s = p.size * ((Math.sin(p.twinkleStep) + 1) * 0.3 + 0.7);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;

      // Glow halo
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 2.2);
      grad.addColorStop(0, p.color);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, s * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Sharp 4-point star
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(0, -s * 2);
      ctx.quadraticCurveTo(0, 0, s * 2, 0);
      ctx.quadraticCurveTo(0, 0, 0, s * 2);
      ctx.quadraticCurveTo(0, 0, -s * 2, 0);
      ctx.quadraticCurveTo(0, 0, 0, -s * 2);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    // Draw 3D Tumbling Confetti
    const drawConfetti = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotZ * Math.PI) / 180);
      // 3D scale simulation using cos
      const scaleX = Math.cos((p.rotX * Math.PI) / 180);
      const scaleY = Math.sin((p.rotY * Math.PI) / 180);
      ctx.scale(scaleX, scaleY);

      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;

      // Confetti rectangle
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);

      // Metallic sheen line across
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.fillRect(-p.w / 2, -1, p.w, 2);

      ctx.restore();
    };

    // Draw Musical Note
    const drawNote = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.font = `bold ${p.size}px "Cormorant Garamond", serif, "Apple Color Emoji"`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.fillText(p.symbol, 0, 0);
      ctx.restore();
    };

    // Draw Bokeh Glow Orb
    const drawBokeh = (p) => {
      p.pulseStep += p.pulseSpeed;
      const alpha = (Math.sin(p.pulseStep) + 1) * 0.15 + 0.1;

      ctx.save();
      ctx.translate(p.x, p.y);
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.radius);
      grad.addColorStop(0, `rgba(${p.color}, ${alpha * 1.5})`);
      grad.addColorStop(0.6, `rgba(${p.color}, ${alpha * 0.6})`);
      grad.addColorStop(1, `rgba(${p.color}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const update = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (p.type === 'star') {
          p.x += p.speedX;
          p.y += p.speedY;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
          drawStar(p);
        } else if (p.type === 'confetti') {
          p.y += p.speedY;
          p.x += p.speedX;
          p.rotX += p.rotSpeedX;
          p.rotY += p.rotSpeedY;
          p.rotZ += p.rotSpeedZ;
          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          drawConfetti(p);
        } else if (p.type === 'note') {
          p.y += p.speedY;
          p.oscillationStep += p.oscillationSpeed;
          p.x += Math.sin(p.oscillationStep) * p.oscillationAmp + p.speedX;
          if (p.y < -30) {
            p.y = height + 20;
            p.x = Math.random() * width;
          }
          drawNote(p);
        } else if (p.type === 'bokeh') {
          p.y += p.speedY;
          p.x += p.speedX;
          if (p.y < -p.radius * 2) {
            p.y = height + p.radius * 2;
            p.x = Math.random() * width;
          }
          drawBokeh(p);
        }
      }

      animationFrameId = requestAnimationFrame(update);
    };

    update();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 w-full h-full z-15 ${className}`}
    />
  );
};

export default PartySparkles;
