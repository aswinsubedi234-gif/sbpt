'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal({ children, delay = 0, direction = 'up', distance = 60, duration = 1.2, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const dirs = {
      up: { y: distance, x: 0 },
      down: { y: -distance, x: 0 },
      left: { y: 0, x: distance },
      right: { y: 0, x: -distance },
    };

    const d = dirs[direction] || dirs.up;

    gsap.fromTo(el,
      { opacity: 0, y: d.y, x: d.x },
      {
        opacity: 1, y: 0, x: 0,
        duration,
        delay: delay / 1000,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, [delay, direction, distance, duration]);

  return <div ref={ref} className={className} style={{ opacity: 0 }}>{children}</div>;
}
