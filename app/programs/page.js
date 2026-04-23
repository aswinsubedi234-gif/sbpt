import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import ProgramCard from '../components/ProgramCard';
import { courses } from '../data/courses';
import Link from 'next/link';
import Image from 'next/image';
import './programs.css';

export const metadata = {
  title: 'Programs & Courses',
  description: 'Explore SBPT\'s range of baking & pastry programs: 6-month Professional Diploma, 3-month Certificate, 6-week Intensive, and more.',
};

export default function Programs() {
  return (
    <>
      <Navbar />
      <main className="page-enter">
        <section className="programs-hero">
          <div className="programs-hero__bg">
            <Image src="/images/croissants-golden.jpg" alt="Golden croissants" fill sizes="100vw" style={{objectFit:'cover'}} priority />
          </div>
          <div className="programs-hero__overlay"></div>
          <div className="container programs-hero__content">
            <span className="overline">Our Programs</span>
            <h1>Find Your Perfect Program</h1>
            <p>From intensive diplomas to weekend workshops — there&apos;s a path for every aspiration.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="programs-page__grid">
              {courses.map((course, i) => (
                <ScrollReveal key={course.id} delay={i * 80}>
                  <ProgramCard course={course} index={i} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--cream">
          <div className="container">
            <ScrollReveal>
              <div className="section-header">
                <span className="overline">Compare Programs</span>
                <h2>Side-by-Side Comparison</h2>
                <p>Find the program that fits your schedule, goals, and experience level.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="comparison-table-wrapper">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Program</th>
                      <th>Duration</th>
                      <th>Schedule</th>
                      <th>Level</th>
                      <th>Certification</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((c) => (
                      <tr key={c.id}>
                        <td><div className="comparison-table__name"><span className="comparison-table__icon">{c.icon}</span><strong>{c.shortTitle}</strong></div></td>
                        <td>{c.duration}</td>
                        <td>{c.schedule}</td>
                        <td><span className={`comparison-table__badge comparison-table__badge--${c.level.toLowerCase()}`}>{c.level}</span></td>
                        <td className="comparison-table__cert">{c.certification}</td>
                        <td><Link href={`/programs/${c.slug}`} className="btn btn--ghost" style={{fontSize:'0.7rem'}}>Details →</Link></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="section section--dark" style={{textAlign:'center'}}>
          <div className="container container--narrow">
            <ScrollReveal>
              <span className="overline">Ready to Start?</span>
              <h2 style={{color:'var(--cream)',marginBottom:'var(--space-md)'}}>Begin Your Culinary Journey Today</h2>
              <p style={{color:'var(--cream-muted)',marginBottom:'var(--space-2xl)',fontSize:'var(--text-lg)'}}>With only 10 seats per batch, our programs fill up quickly.</p>
              <div style={{display:'flex',gap:'var(--space-md)',justifyContent:'center',flexWrap:'wrap'}}>
                <Link href="/apply" className="btn btn--primary btn--lg">Apply Now</Link>
                <Link href="/contact" className="btn btn--outline btn--lg">Contact Admissions</Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
