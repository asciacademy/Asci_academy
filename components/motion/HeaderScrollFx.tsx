'use client';

import { useEffect } from 'react';

/** Landing header: reading-progress bar, auto-hide on scroll down, reveal on scroll up. */
export default function HeaderScrollFx() {
  useEffect(() => {
    const header = document.getElementById('site-header');
    if (!header) return;
    const bar = header.querySelector<HTMLElement>('.scroll-progress');
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      const delta = y - lastY;
      // Ignore tiny jitter; hide only after leaving the hero area and while no menu is open.
      if (Math.abs(delta) > 4) {
        const menuOpen = header.querySelector('[aria-expanded="true"]');
        header.style.transform = y > 160 && delta > 0 && !menuOpen ? 'translateY(-100%)' : 'translateY(0)';
        lastY = y;
      }
      header.classList.toggle('shadow-soft-sm', y > 8);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return null;
}
