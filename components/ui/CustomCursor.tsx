'use client';

import { useEffect } from 'react';

export default function CustomCursor() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;

    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    const cursorDot = document.createElement('div');
    cursorDot.className = 'custom-cursor-dot';
    document.body.appendChild(cursorDot);

    let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0;

    function onMouseMove(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
    }

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.1;
      cursorY += (mouseY - cursorY) * 0.1;
      cursor.style.left = cursorX + 'px';
      cursor.style.top = cursorY + 'px';
      requestAnimationFrame(animateCursor);
    }

    document.addEventListener('mousemove', onMouseMove);
    animateCursor();

    function addHover(el: Element) {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor-hover');
        cursorDot.classList.add('cursor-hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor-hover');
        cursorDot.classList.remove('cursor-hover');
      });
    }

    // Apply to existing + future elements via MutationObserver
    document.querySelectorAll('a, button, .service-card').forEach(addHover);

    const mo = new MutationObserver(() => {
      document.querySelectorAll('a, button, .service-card').forEach(addHover);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      mo.disconnect();
      cursor.remove();
      cursorDot.remove();
    };
  }, []);

  return null;
}
