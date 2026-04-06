import React, { useEffect, useRef } from 'react';
import { playVictory } from '../services/SoundEngine';
import './Celebration.css';

const NUM_CONFETTI = 120;

const COLORS = [
  '#b05bff','#c21841','#f59e0b','#10b981','#60a5fa','#f472b6','#34d399','#fbbf24'
];

const randomBetween = (a, b) => a + Math.random() * (b - a);

const Celebration = ({ onClose }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    playVictory();
    // Also schedule a second delayed burst for the applause feel
    const t1 = setTimeout(playVictory, 1500);
    const t2 = setTimeout(playVictory, 3000);

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: NUM_CONFETTI }, () => ({
      x: randomBetween(0, canvas.width),
      y: randomBetween(-200, -10),
      w: randomBetween(8, 16),
      h: randomBetween(14, 22),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      vx: randomBetween(-3, 3),
      vy: randomBetween(3, 8),
      rot: randomBetween(0, 360),
      rotSpeed: randomBetween(-5, 5),
      opacity: 1,
    }));

    let rafId;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();

        p.x  += p.vx;
        p.y  += p.vy;
        p.vy += 0.12; // gravity
        p.rot += p.rotSpeed;
        if (p.y > canvas.height) {
          p.opacity -= 0.05;
        }
      });
      rafId = requestAnimationFrame(draw);
    };

    draw();

    const autoClose = setTimeout(onClose, 6000);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(autoClose);
    };
  }, [onClose]);

  return (
    <div className="celebration-overlay" onClick={onClose}>
      <canvas ref={canvasRef} className="confetti-canvas" />
      <div className="celebration-center">
        <div className="celebration-trophy">🏆</div>
        <h1 className="celebration-title">Arena Conquered!</h1>
        <p className="celebration-sub">100 Levels. Flawless.</p>
        <p className="celebration-tap">Tap anywhere to continue</p>
      </div>
    </div>
  );
};

export default Celebration;
