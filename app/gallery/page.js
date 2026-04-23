'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from 'next/image';
import './gallery.css';

gsap.registerPlugin(ScrollTrigger);

const categories = ['All', 'Pastry', 'Bread & Pizza', 'Cakes', 'Students', 'Kitchen'];

const photos = [
  { src: '/images/danish-pastries.jpg', label: 'Danish Pastry Collection', cat: 'Pastry' },
  { src: '/images/student-pastry-creations.jpg', label: 'Student Pastry Showpiece', cat: 'Students' },
  { src: '/images/croissants-golden.jpg', label: 'Golden Butter Croissants', cat: 'Pastry' },
  { src: '/images/kitchen-lab.jpg', label: 'Professional Kitchen Lab', cat: 'Kitchen' },
  { src: '/images/mango-cake.jpg', label: 'Mango Layer Cake', cat: 'Cakes' },
  { src: '/images/pizza-closeup.jpg', label: 'Neapolitan Pizza', cat: 'Bread & Pizza' },
  { src: '/images/chocolate-croissant.jpg', label: 'Pain au Chocolat', cat: 'Pastry' },
  { src: '/images/hands-on-class.jpg', label: 'Hands-On Training', cat: 'Kitchen' },
  { src: '/images/donuts-closeup.jpg', label: 'Gourmet Donuts', cat: 'Pastry' },
  { src: '/images/graduation-ceremony.jpg', label: 'Graduation Day', cat: 'Students' },
  { src: '/images/tarts-plate.jpg', label: 'Artisan Tarts', cat: 'Pastry' },
  { src: '/images/pizza-trio.jpg', label: 'Pizza Masterclass', cat: 'Bread & Pizza' },
  { src: '/images/mini-cake.jpg', label: 'Petit Gâteau', cat: 'Cakes' },
  { src: '/images/student-donuts.jpg', label: 'Student with Fresh Donuts', cat: 'Students' },
  { src: '/images/quiche-tart.jpg', label: 'Quiche Lorraine', cat: 'Pastry' },
  { src: '/images/dough-kneading.jpg', label: 'Artisan Dough Work', cat: 'Bread & Pizza' },
  { src: '/images/pain-au-chocolat.jpg', label: 'Pastry Display', cat: 'Pastry' },
  { src: '/images/student-group-pizza.jpg', label: 'Student Pizza Class', cat: 'Students' },
  { src: '/images/scrambled-eggs-toast.jpg', label: 'Brunch Plating', cat: 'Kitchen' },
  { src: '/images/pastry-collection.jpg', label: 'Pastry Collection', cat: 'Pastry' },
  { src: '/images/bakery-display.jpg', label: 'Bakery Display', cat: 'Kitchen' },
];

const videos = [
  { src: '/videos/showcase-1.mp4', label: 'Kitchen in Action' },
  { src: '/videos/showcase-2.mp4', label: 'Pastry Making' },
  { src: '/videos/showcase-3.mp4', label: 'Bread Shaping' },
  { src: '/videos/showcase-4.mp4', label: 'Cake Decoration' },
  { src: '/videos/showcase-5.mp4', label: 'Student Showcase' },
  { src: '/videos/showcase-6.mp4', label: 'Dough Work' },
  { src: '/videos/showcase-7.mp4', label: 'Final Plating' },
];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const gridRef = useRef(null);

  const filtered = filter === 'All' ? photos : photos.filter(p => p.cat === filter);

  useEffect(() => {
    if (gridRef.current) {
      gsap.fromTo(gridRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out' }
      );
    }
  }, [filter]);

  return (
    <>
      <Navbar />
      <main className="page-enter">
        {/* Hero */}
        <section className="gallery-hero">
          <div className="gallery-hero__bg">
            <Image src="/images/danish-pastries.jpg" alt="SBPT Gallery" fill sizes="100vw" style={{objectFit:'cover'}} priority />
          </div>
          <div className="gallery-hero__overlay"></div>
          <div className="container gallery-hero__content">
            <span className="overline">Gallery</span>
            <h1>Our Craft in Focus</h1>
            <p>Every image tells a story of passion, precision, and pastry perfection.</p>
          </div>
        </section>

        {/* Photo Gallery */}
        <section className="section">
          <div className="container">
            {/* Filters */}
            <div className="gallery-filters">
              {categories.map(cat => (
                <button key={cat} className={`gallery-filter ${filter === cat ? 'gallery-filter--active' : ''}`} onClick={() => setFilter(cat)}>
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="gallery-grid" ref={gridRef}>
              {filtered.map((item, i) => (
                <div key={item.src + i} className={`gallery-item ${i === 0 ? 'gallery-item--hero' : ''}`} onClick={() => setLightbox(item.src)}>
                  <Image src={item.src} alt={item.label} fill sizes="(max-width: 768px) 100vw, 33vw" style={{objectFit:'cover'}} />
                  <div className="gallery-item__overlay">
                    <span className="gallery-item__label">{item.label}</span>
                    <span className="gallery-item__cat">{item.cat}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Video Showcase */}
        <section className="section section--dark">
          <div className="container">
            <div className="section-header">
              <span className="overline overline--light">Video Showcase</span>
              <h2 style={{color: 'var(--cream)'}}>See Our Kitchen in Action</h2>
              <p style={{color: 'var(--cream-muted)'}}>Watch our students and chefs create magic — from raw dough to stunning presentations.</p>
            </div>
            <div className="video-grid">
              {videos.map((vid, i) => (
                <div key={i} className="video-item">
                  <video muted loop playsInline preload="metadata" onMouseEnter={e => e.target.play()} onMouseLeave={e => { e.target.pause(); e.target.currentTime = 0; }}>
                    <source src={vid.src} type="video/mp4" />
                  </video>
                  <div className="video-item__overlay">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="white" opacity="0.8"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                  </div>
                  <span className="video-item__label">{vid.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        {lightbox && (
          <div className="lightbox" onClick={() => setLightbox(null)}>
            <button className="lightbox__close" onClick={() => setLightbox(null)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div className="lightbox__img" onClick={e => e.stopPropagation()}>
              <Image src={lightbox} alt="Gallery" fill sizes="90vw" style={{objectFit:'contain'}} />
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
