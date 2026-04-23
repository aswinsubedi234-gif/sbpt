'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import ProgramCard from './components/ProgramCard';
import TestimonialCarousel from './components/TestimonialCarousel';
import Footer from './components/Footer';
import ScrollReveal from './components/ScrollReveal';
import { courses } from './data/courses';
import './home.css';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const featuredCourses = courses.filter(c => c.featured);
  const parallaxRefs = useRef([]);
  const marqueeRef = useRef(null);

  useEffect(() => {
    // Parallax images
    parallaxRefs.current.forEach(el => {
      if (!el) return;
      const img = el.querySelector('img');
      if (img) {
        gsap.to(img, {
          yPercent: -15,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }
    });

    // Horizontal text reveal for featured heading
    gsap.utils.toArray('.text-reveal').forEach(el => {
      gsap.fromTo(el, { clipPath: 'inset(0 100% 0 0)' }, {
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.5,
        ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 85%' },
      });
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />

        {/* ══════════ SECTION 1: Editorial Intro ══════════ */}
        <section className="section intro" id="about-intro">
          <div className="container">
            <div className="intro__grid">
              <ScrollReveal direction="left">
                <div className="intro__content">
                  <span className="overline">Established 2018</span>
                  <h2 className="intro__title">Nepal&apos;s First &amp; Finest Baking School</h2>
                  <div className="gold-accent-line"></div>
                  <p className="intro__lead">
                    At the School of Baking and Pastry Technology, we believe that great baking is both
                    a science and an art. Our hands-on training program combines classical French techniques
                    with modern innovation.
                  </p>
                  <p className="intro__text">
                    With a maximum of 10 students per batch, every learner receives personal mentorship from
                    industry-experienced chefs. Our CTEVT-affiliated programs are designed to produce
                    job-ready professionals from day one.
                  </p>
                  <Link href="/about" className="btn btn--ghost intro__cta">
                    Our Story
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </Link>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="right" delay={200}>
                <div className="intro__visual">
                  <div className="intro__image-main" ref={el => parallaxRefs.current[0] = el}>
                    <Image src="/images/kitchen-lab.jpg" alt="SBPT Professional Kitchen with KitchenAid mixers and individual workstations" fill sizes="(max-width: 768px) 100vw, 50vw" style={{objectFit:'cover'}} />
                  </div>
                  <div className="intro__image-float">
                    <Image src="/images/hands-on-class.jpg" alt="Chef demonstrating technique to students in hands-on class" fill sizes="220px" style={{objectFit:'cover'}} />
                  </div>
                  <div className="intro__badge">
                    <span className="intro__badge-number">10</span>
                    <span className="intro__badge-text">Students<br/>Per Batch</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ══════════ SECTION 2: Creations Marquee ══════════ */}
        <section className="marquee-section" ref={marqueeRef}>
          <div className="marquee-section__label">
            <span>Student Creations</span>
          </div>
          <div className="marquee__track">
            {[
              { src: '/images/danish-pastries.jpg', label: 'Danish Pastries' },
              { src: '/images/mango-cake.jpg', label: 'Mango Layer Cake' },
              { src: '/images/donuts-closeup.jpg', label: 'Gourmet Donuts' },
              { src: '/images/tarts-plate.jpg', label: 'Artisan Tarts' },
              { src: '/images/pizza-closeup.jpg', label: 'Neapolitan Pizza' },
              { src: '/images/mini-cake.jpg', label: 'Petit Gâteau' },
              { src: '/images/croissants-golden.jpg', label: 'Butter Croissants' },
              { src: '/images/quiche-tart.jpg', label: 'Quiche Lorraine' },
              { src: '/images/chocolate-croissant.jpg', label: 'Pain au Chocolat' },
              { src: '/images/scrambled-eggs-toast.jpg', label: 'Brunch Plating' },
              { src: '/images/danish-pastries.jpg', label: 'Danish Pastries' },
              { src: '/images/mango-cake.jpg', label: 'Mango Layer Cake' },
              { src: '/images/donuts-closeup.jpg', label: 'Gourmet Donuts' },
              { src: '/images/tarts-plate.jpg', label: 'Artisan Tarts' },
            ].map((item, i) => (
              <div key={i} className="marquee__item">
                <Image src={item.src} alt={item.label} width={320} height={320} style={{objectFit:'cover'}} />
                <span className="marquee__item-label">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════ SECTION 3: What You&apos;ll Master ══════════ */}
        <section className="section section--cream" id="what-youll-learn">
          <div className="container">
            <ScrollReveal>
              <div className="section-header">
                <span className="overline">What You&apos;ll Master</span>
                <h2 className="text-reveal">From Flour to Masterpiece</h2>
                <p>Our curriculum covers every discipline of modern baking and pastry arts</p>
              </div>
            </ScrollReveal>
            <div className="skills-grid">
              {[
                { img: '/images/croissants-golden.jpg', title: 'Viennoiserie', desc: 'Croissants, Danish, Brioche — master laminated dough techniques' },
                { img: '/images/mango-cake.jpg', title: 'Cake & Pâtisserie', desc: 'Layer cakes, entremets, mousse, and decorative chocolate work' },
                { img: '/images/pizza-trio.jpg', title: 'Artisan Bread & Pizza', desc: 'Sourdough, focaccia, baguettes, and Neapolitan-style pizza' },
                { img: '/images/tarts-plate.jpg', title: 'Tarts & Desserts', desc: 'French tarts, pies, plated desserts, and sugar work' },
              ].map((skill, i) => (
                <ScrollReveal key={i} delay={i * 120}>
                  <div className="skill-card">
                    <div className="skill-card__image" ref={el => parallaxRefs.current[i + 1] = el}>
                      <Image src={skill.img} alt={skill.title} fill sizes="(max-width: 768px) 100vw, 25vw" style={{objectFit:'cover'}} />
                    </div>
                    <h4 className="skill-card__title">{skill.title}</h4>
                    <p className="skill-card__desc">{skill.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ SECTION 4: Programs ══════════ */}
        <section className="section programs-section" id="programs">
          <div className="container">
            <ScrollReveal>
              <div className="section-header">
                <span className="overline">Our Programs</span>
                <h2>Choose Your Path</h2>
                <p>From comprehensive diplomas to focused workshops — find your perfect program</p>
              </div>
            </ScrollReveal>
            <div className="programs__grid">
              {featuredCourses.map((course, i) => (
                <ScrollReveal key={course.id} delay={i * 100}>
                  <ProgramCard course={course} index={i} />
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal>
              <div className="section-cta">
                <Link href="/programs" className="btn btn--outline-dark">View All Programs & Compare</Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ══════════ SECTION 5: Cinematic Philosophy ══════════ */}
        <section className="philosophy" id="philosophy">
          <div className="philosophy__bg" ref={el => parallaxRefs.current[5] = el}>
            <Image src="/images/dough-kneading.jpg" alt="Hands shaping dough — the craft of baking" fill sizes="100vw" style={{objectFit:'cover'}} quality={85} />
          </div>
          <div className="philosophy__overlay"></div>
          <div className="container philosophy__inner">
            <ScrollReveal>
              <span className="overline overline--light">Our Philosophy</span>
              <blockquote className="philosophy__quote">
                &ldquo;We don&apos;t just teach recipes. We cultivate artisans who understand the science,
                honor the craft, and push the boundaries of what&apos;s possible with flour, butter, and fire.&rdquo;
              </blockquote>
              <div className="philosophy__author">
                <div className="philosophy__author-img">
                  <Image src="/images/graduation-ceremony.jpg" alt="Chef Sudan Shah" width={56} height={56} style={{objectFit:'cover', borderRadius:'50%'}} />
                </div>
                <div>
                  <cite className="philosophy__name">Chef Sudan Shah</cite>
                  <span className="philosophy__role">Founder &amp; Head Instructor</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ══════════ SECTION 6: Why SBPT ══════════ */}
        <section className="section why-section" id="why-sbpt">
          <div className="container">
            <div className="why__layout">
              <ScrollReveal direction="left">
                <div className="why__content">
                  <span className="overline">Why Choose SBPT</span>
                  <h2>An Experience Unlike Any Other</h2>
                  <div className="gold-accent-line"></div>
                  <div className="why__features">
                    <div className="why__feature">
                      <span className="why__feature-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M12 15l-3.5 2 .67-3.89L6 10.13l3.91-.57L12 6l2.09 3.56 3.91.57-2.83 2.98L15.84 17z"/><path d="M5 21h14"/></svg></span>
                      <div><h4>Nepal&apos;s Pioneer</h4><p>The first dedicated baking &amp; pastry school in Nepal, setting standards since 2018.</p></div>
                    </div>
                    <div className="why__feature">
                      <span className="why__feature-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><circle cx="12" cy="8" r="4"/><path d="M6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2"/><path d="M15 3a4 4 0 010 6"/></svg></span>
                      <div><h4>Expert Faculty</h4><p>Learn from award-winning chefs with international 5-star hotel experience.</p></div>
                    </div>
                    <div className="why__feature">
                      <span className="why__feature-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg></span>
                      <div><h4>90% Hands-On</h4><p>Each student gets their own workstation. Learning by doing, from day one.</p></div>
                    </div>
                    <div className="why__feature">
                      <span className="why__feature-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></span>
                      <div><h4>CTEVT Certified</h4><p>Nationally recognized certification that opens doors to careers worldwide.</p></div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="right" delay={200}>
                <div className="why__images">
                  <div className="why__img why__img--1" ref={el => parallaxRefs.current[6] = el}>
                    <Image src="/images/student-group-pizza.jpg" alt="SBPT students showcasing their pizza creations" fill sizes="(max-width:768px) 100vw, 40vw" style={{objectFit:'cover'}} />
                  </div>
                  <div className="why__img why__img--2">
                    <Image src="/images/student-donuts.jpg" alt="Student proudly presenting handmade donuts" fill sizes="200px" style={{objectFit:'cover'}} />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ══════════ SECTION 7: Student Life Band ══════════ */}
        <section className="life-band">
          <div className="life-band__grid">
            {[
              { src: '/images/student-pastry-creations.jpg', label: 'Pastry Showpiece', tall: true },
              { src: '/images/pain-au-chocolat.jpg', label: 'Fresh from the Oven' },
              { src: '/images/student-donuts.jpg', label: 'Hands-On Training' },
              { src: '/images/graduation-ceremony.jpg', label: 'Graduation Day', wide: true },
              { src: '/images/pizza-trio.jpg', label: 'Pizza Masterclass' },
            ].map((item, i) => (
              <div key={i} className={`life-band__item ${item.tall ? 'life-band__item--tall' : ''} ${item.wide ? 'life-band__item--wide' : ''}`}>
                <Image src={item.src} alt={item.label} fill sizes="33vw" style={{objectFit:'cover'}} />
                <div className="life-band__overlay">
                  <span>{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════ SECTION 8: Testimonials ══════════ */}
        <TestimonialCarousel />

        {/* ══════════ SECTION 9: Gallery Preview ══════════ */}
        <section className="section section--cream gallery-preview" id="gallery-preview">
          <div className="container">
            <ScrollReveal>
              <div className="section-header">
                <span className="overline">From Our Kitchen</span>
                <h2>Crafted by Our Students</h2>
                <p>Real creations from our professional kitchen — made with passion, precision, and pride</p>
              </div>
            </ScrollReveal>
            <div className="gallery-preview__grid">
              {[
                { src: '/images/danish-pastries.jpg', label: 'Danish Collection' },
                { src: '/images/chocolate-croissant.jpg', label: 'Chocolate Croissant' },
                { src: '/images/mango-cake.jpg', label: 'Mango Cake' },
                { src: '/images/donuts-closeup.jpg', label: 'Gourmet Donuts' },
                { src: '/images/croissants-golden.jpg', label: 'Butter Croissants' },
                { src: '/images/quiche-tart.jpg', label: 'Quiche' },
              ].map((item, i) => (
                <ScrollReveal key={i} delay={i * 80}>
                  <div className="gallery-preview__item">
                    <Image src={item.src} alt={item.label} fill sizes="(max-width: 768px) 100vw, 33vw" style={{objectFit:'cover'}} />
                    <div className="gallery-preview__hover">
                      <span>{item.label}</span>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal>
              <div className="section-cta">
                <Link href="/gallery" className="btn btn--outline-dark">View Full Gallery</Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ══════════ SECTION 10: Video Showcase ══════════ */}
        <section className="section section--dark video-showcase" id="videos">
          <div className="container">
            <ScrollReveal>
              <div className="section-header">
                <span className="overline overline--light">Behind the Scenes</span>
                <h2 style={{color: 'var(--cream)'}}>Watch Our Kitchen in Action</h2>
                <p style={{color: 'var(--cream-muted)'}}>From raw ingredients to stunning creations — see what a day at SBPT looks like.</p>
              </div>
            </ScrollReveal>
            <div className="video-row">
              {[
                { src: '/videos/showcase-1.mp4', label: 'Kitchen Session' },
                { src: '/videos/showcase-2.mp4', label: 'Pastry Making' },
                { src: '/videos/showcase-3.mp4', label: 'Bread Shaping' },
                { src: '/videos/showcase-5.mp4', label: 'Student Showcase' },
              ].map((vid, i) => (
                <ScrollReveal key={i} delay={i * 100}>
                  <div className="video-card">
                    <video muted loop playsInline preload="metadata" onMouseEnter={e => e.target.play()} onMouseLeave={e => { e.target.pause(); e.target.currentTime = 0; }}>
                      <source src={vid.src} type="video/mp4" />
                    </video>
                    <div className="video-card__play">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="white" opacity="0.9"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                    </div>
                    <span className="video-card__label">{vid.label}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal>
              <div className="section-cta" style={{marginTop: 'var(--space-2xl)'}}>
                <Link href="/gallery" className="btn btn--outline">See Full Gallery &amp; Videos</Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
