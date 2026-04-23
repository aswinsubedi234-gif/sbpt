'use client';
import { useEffect, useRef, useState } from 'react';
import './StatsBar.css';

const stats = [
  { number: 2018, label: 'Year Founded', prefix: '', suffix: '', isYear: true },
  { number: 10, label: 'Students Per Batch', prefix: '', suffix: ' Max' },
  { number: 800, label: 'Training Hours', prefix: '', suffix: '+' },
  { number: 500, label: 'Graduates & Counting', prefix: '', suffix: '+' },
];

function AnimatedNumber({ target, isYear, prefix, suffix, inView }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    
    const duration = 2000;
    const startTime = Date.now();
    const startVal = isYear ? target - 20 : 0;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      
      setCurrent(Math.round(startVal + (target - startVal) * eased));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [inView, target, isYear]);

  return (
    <span className="stats__number">
      {prefix}{current}{suffix}
    </span>
  );
}

export default function StatsBar() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats" ref={ref}>
      <div className="container">
        <div className="stats__grid">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`stats__item ${inView ? 'stats__item--visible' : ''}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <AnimatedNumber
                target={stat.number}
                isYear={stat.isYear}
                prefix={stat.prefix}
                suffix={stat.suffix}
                inView={inView}
              />
              <span className="stats__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
