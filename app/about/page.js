import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import { schoolInfo, team } from '../data/team';
import Image from 'next/image';
import './about.css';

export const metadata = {
  title: 'About Us',
  description: 'Founded in 2018, SBPT is Nepal\'s first bakery and pastry school. Learn about our founder Chef Sudan Shah and our world-class training facility.',
};

export default function About() {
  return (
    <>
      <Navbar />
      <main className="page-enter">
        <section className="about-hero">
          <div className="about-hero__bg">
            <Image src="/images/kitchen-lab.jpg" alt="SBPT Kitchen" fill sizes="100vw" style={{objectFit:'cover'}} priority />
          </div>
          <div className="about-hero__overlay"></div>
          <div className="container about-hero__content">
            <span className="overline">Our Story</span>
            <h1>Where Craft Meets Passion</h1>
            <p>Nepal&apos;s first dedicated baking &amp; pastry school, shaping the future of culinary arts since 2018.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="about-story">
              <ScrollReveal>
                <div className="about-story__content">
                  <span className="overline">Founded 2018</span>
                  <h2>Nepal&apos;s First Bakery &amp; Pastry School</h2>
                  <hr className="gold-line gold-line--left" />
                  <p>{schoolInfo.aboutDetailed}</p>
                  <p>{schoolInfo.vision}</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <div className="about-story__image">
                  <Image src="/images/hands-on-class.jpg" alt="Hands-on class" fill sizes="(max-width:768px) 100vw, 50vw" style={{objectFit:'cover'}} />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="section section--cream">
          <div className="container">
            <div className="about-mission">
              <ScrollReveal>
                <div className="about-mission__card">
                  <span className="about-mission__icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></span>
                  <h3>Our Mission</h3>
                  <p>{schoolInfo.mission}</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={150}>
                <div className="about-mission__card">
                  <span className="about-mission__icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg></span>
                  <h3>Our Vision</h3>
                  <p>To be the finest bakery/pastry school in Nepal, producing the best-prepared professionals entering the industry.</p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={300}>
                <div className="about-mission__card">
                  <span className="about-mission__icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></span>
                  <h3>Our Values</h3>
                  <p>Excellence in craft, personal attention to every student, and unwavering commitment to industry-ready education.</p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="about-founder">
              <ScrollReveal>
                <div className="about-founder__image">
                  <Image src="/images/graduation-ceremony.jpg" alt="Chef Sudan Shah with graduate" fill sizes="(max-width:768px) 100vw, 40vw" style={{objectFit:'cover'}} />
                </div>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <div className="about-founder__content">
                  <span className="overline">Meet the Founder</span>
                  <h2>{team.founder.name}</h2>
                  <h4 className="about-founder__title">{team.founder.title}</h4>
                  <hr className="gold-line gold-line--left" />
                  <p>{team.founder.bio}</p>
                  <div className="about-founder__credentials">
                    <div className="about-founder__credential">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                      <span>{team.founder.credentials}</span>
                    </div>
                    <div className="about-founder__credential">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      <span>{team.founder.experience}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="section section--dark">
          <div className="container">
            <ScrollReveal>
              <div className="section-header">
                <span className="overline">Our Facility</span>
                <h2>State-of-the-Art Kitchen</h2>
                <p>Professional-grade equipment in a dedicated baking &amp; pastry lab.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="about-facility__grid">
                {[
                  { img: '/images/kitchen-lab.jpg', label: 'Professional Kitchen' },
                  { img: '/images/hands-on-class.jpg', label: 'Training Sessions' },
                  { img: '/images/dough-kneading.jpg', label: 'Hands-On Practice' },
                  { img: '/images/student-group-pizza.jpg', label: 'Student Batches' },
                ].map((item, i) => (
                  <div key={i} className="about-facility__item">
                    <div className="about-facility__img">
                      <Image src={item.img} alt={item.label} fill sizes="25vw" style={{objectFit:'cover'}} />
                    </div>
                    <span className="about-facility__label">{item.label}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
