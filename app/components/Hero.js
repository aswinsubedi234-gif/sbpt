'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './Hero.css';

const heroSlides = [
  { src: '/images/danish-pastries.jpg', alt: 'Danish Pastry Collection' },
  { src: '/images/croissants-golden.jpg', alt: 'Golden Butter Croissants' },
  { src: '/images/mango-cake.jpg', alt: 'Mango Layer Cake' },
  { src: '/images/tarts-plate.jpg', alt: 'Artisan Tarts' },
  { src: '/images/chocolate-croissant.jpg', alt: 'Pain au Chocolat' },
];

export default function Hero() {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const bgs = hero.querySelectorAll('.hero__slide');
      bgs.forEach(bg => { bg.style.transform = `translateY(${scrollY * 0.25}px) scale(1.12)`; });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    const text = textRef.current;
    if (text) setTimeout(() => text.classList.add('hero__content--visible'), 300);

    // Auto slideshow
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => { window.removeEventListener('scroll', handleScroll); clearInterval(interval); };
  }, []);

  return (
    <section className="hero" ref={heroRef} id="hero">
      {/* Sliding backgrounds */}
      {heroSlides.map((slide, i) => (
        <div key={i} className={`hero__slide ${i === current ? 'hero__slide--active' : ''}`}>
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            quality={90}
            sizes="100vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
      ))}
      <div className="hero__overlay"></div>
      <div className="hero__texture"></div>

      {/* Slide indicators */}
      <div className="hero__indicators">
        {heroSlides.map((_, i) => (
          <button key={i} className={`hero__indicator ${i === current ? 'hero__indicator--active' : ''}`} onClick={() => setCurrent(i)} aria-label={`Slide ${i + 1}`} />
        ))}
      </div>

      <div className="hero__content" ref={textRef}>
        <div className="hero__badge">
          <span className="hero__badge-dot"></span>
          CTEVT Affiliated · Est. 2018
        </div>

        <h1 className="hero__title">
          <span className="hero__title-line">Where Passion</span>
          <span className="hero__title-line hero__title-line--accent">Meets Mastery</span>
        </h1>

        <p className="hero__subtitle">
          Nepal&apos;s premier baking &amp; pastry institute. Master the art of French pastry,
          artisan bread, and chocolate making under world-class chefs.
        </p>

        <div className="hero__actions">
          <Link href="/programs" className="btn btn--primary btn--lg hero__btn">
            Explore Programs
          </Link>
          <Link href="/apply" className="btn btn--outline btn--lg hero__btn">
            Apply Now
          </Link>
        </div>

        <div className="hero__scroll-indicator">
          <span>Scroll to discover</span>
          <div className="hero__scroll-line">
            <div className="hero__scroll-dot"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
