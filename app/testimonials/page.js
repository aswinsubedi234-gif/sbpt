import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import { testimonials } from '../data/testimonials';
import Link from 'next/link';
import Image from 'next/image';
import './testimonials.css';

export const metadata = {
  title: 'Success Stories',
  description: 'Read how SBPT graduates have transformed their passion into successful careers in bakeries, 5-star hotels, and their own businesses.',
};

export default function Testimonials() {
  return (
    <>
      <Navbar />
      <main className="page-enter">
        <section className="test-hero">
          <div className="test-hero__bg">
            <Image src="/images/graduation-ceremony.jpg" alt="SBPT Graduation" fill sizes="100vw" style={{objectFit:'cover'}} priority />
          </div>
          <div className="test-hero__overlay"></div>
          <div className="container test-hero__content">
            <span className="overline">Success Stories</span>
            <h1>Our Graduates, Their Stories</h1>
            <p>Real transformations from real students who turned their passion into profession.</p>
          </div>
        </section>

        <section className="section">
          <div className="container container--narrow">
            <div className="testimonials-list">
              {testimonials.map((t, i) => (
                <ScrollReveal key={t.id} delay={i * 100}>
                  <article className="testimonial-full">
                    <div className="testimonial-full__avatar">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <blockquote className="testimonial-full__quote">&ldquo;{t.quote}&rdquo;</blockquote>
                    <div className="testimonial-full__meta">
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                      <span className="testimonial-full__program">{t.program}</span>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--dark" style={{textAlign: 'center'}}>
          <div className="container container--narrow">
            <ScrollReveal>
              <h2 style={{color: 'var(--cream)', marginBottom: 'var(--space-md)'}}>Ready to Write Your Success Story?</h2>
              <p style={{color: 'var(--cream-muted)', marginBottom: 'var(--space-2xl)'}}>Join hundreds of graduates who have launched their culinary careers with SBPT.</p>
              <Link href="/apply" className="btn btn--primary btn--lg">Apply Now</Link>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
