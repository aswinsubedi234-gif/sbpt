'use client';
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { testimonials } from '../data/testimonials';
import './TestimonialCarousel.css';

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const quoteRef = useRef(null);

  const t = testimonials[active];

  useEffect(() => {
    // Auto-advance
    const interval = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (quoteRef.current) {
      gsap.fromTo(quoteRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
      );
    }
  }, [active]);

  return (
    <section className="testimonial-section" ref={sectionRef}>
      <div className="testimonial-section__bg">
        <div className="testimonial-section__pattern"></div>
      </div>
      <div className="container">
        <div className="testimonial-section__header">
          <span className="overline">What Our Students Say</span>
          <h2>Stories of Transformation</h2>
        </div>

        <div className="testimonial-stage">
          {/* Large quote mark */}
          <div className="testimonial-stage__quotemark">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="0.5" opacity="0.3">
              <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/>
              <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>
            </svg>
          </div>

          <div className="testimonial-card" ref={quoteRef} key={active}>
            <blockquote className="testimonial-card__quote">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <div className="testimonial-card__author">
              <div className="testimonial-card__avatar">
                {t.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="testimonial-card__info">
                <strong>{t.name}</strong>
                <span>{t.role}</span>
                <span className="testimonial-card__program">{t.program}</span>
              </div>
            </div>
          </div>

          {/* Navigation dots */}
          <div className="testimonial-nav">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testimonial-nav__dot ${i === active ? 'testimonial-nav__dot--active' : ''}`}
                onClick={() => setActive(i)}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>

          {/* Arrow buttons */}
          <button className="testimonial-arrow testimonial-arrow--prev" onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)} aria-label="Previous">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button className="testimonial-arrow testimonial-arrow--next" onClick={() => setActive((active + 1) % testimonials.length)} aria-label="Next">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>

        {/* Counter */}
        <div className="testimonial-counter">
          <span className="testimonial-counter__current">{String(active + 1).padStart(2, '0')}</span>
          <span className="testimonial-counter__sep">/</span>
          <span className="testimonial-counter__total">{String(testimonials.length).padStart(2, '0')}</span>
        </div>
      </div>
    </section>
  );
}
