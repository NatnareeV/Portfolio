'use client';

import { useEffect, useRef } from 'react';

export default function StarBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // เช็คธีมปัจจุบันเพื่อเลือกสีดาว
    const getStarColor = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      return isLight ? '#7c3aed' : '#ffffff'; // สีม่วงเข้มขึ้นสำหรับ Light Mode
    };

    const makeStars = (count, size, speed, color) => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      return Array.from({ length: isLight ? count * 1.5 : count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size,
        speed: speed * (0.5 + Math.random()),
        color: color || getStarColor(),
        opacity: isLight ? Math.random() * 0.5 + 0.5 : Math.random() * 0.7 + 0.3,
      }));
    };

    let stars = [
      ...makeStars(250, 1, 0.3),
      ...makeStars(100, 2, 0.15),
      ...makeStars(30,  2, 0.08, '#a855f7'),
    ];

    let animId;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      stars.forEach((s) => {
        ctx.save();
        ctx.globalAlpha = s.opacity;
        ctx.fillStyle = s.color;
        ctx.shadowBlur = s.size > 1 ? 6 : 0;
        ctx.shadowColor = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        s.y -= s.speed;
        if (s.y < -5) {
          s.y = height + 5;
          s.x = Math.random() * width;
        }
      });
      animId = requestAnimationFrame(draw);
    };

    draw();

    // ฟังการเปลี่ยนแปลงธีมเพื่ออัปเดตสีดาวทันที
    const observer = new MutationObserver(() => {
      const newColor = getStarColor();
      stars = stars.map(s => ({
        ...s,
        color: s.color === '#a855f7' ? '#a855f7' : newColor
      }));
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    />
  );
}
