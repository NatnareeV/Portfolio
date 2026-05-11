'use client';

import { useEffect } from 'react';

export default function CatCursor() {
  useEffect(() => {
    // สร้าง element ถ้ายังไม่มี (กรณีป้องกันความผิดพลาด)
    let cursor = document.getElementById('custom-cursor');
    if (!cursor) {
      cursor = document.createElement('div');
      cursor.id = 'custom-cursor';
      document.body.appendChild(cursor);
    }

    const moveCursor = (e) => {
      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
    };

    const handleMouseLeave = () => { if (cursor) cursor.style.display = 'none'; };
    const handleMouseEnter = () => { if (cursor) cursor.style.display = 'block'; };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  return null; // แสดงผลผ่าน DOM ที่จัดการใน useEffect เพื่อความชัวร์
}
