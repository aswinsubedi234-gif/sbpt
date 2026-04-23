import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import { team } from '../data/team';
import Image from 'next/image';
import './visiting.css';

export const metadata = {
  title: 'Visiting Faculties',
  description: 'Meet our award-winning visiting chefs who bring international expertise and competition experience to SBPT students.',
};

export default function VisitingFaculties() {
  return (
    <>
      <Navbar />
      <main className="page-enter">
        <section className="vf-hero">
          <div className="vf-hero__bg">
            <Image src="/images/hands-on-class.jpg" alt="Chef teaching students" fill sizes="100vw" style={{objectFit:'cover'}} priority />
          </div>
          <div className="vf-hero__overlay"></div>
          <div className="container vf-hero__content">
            <span className="overline">Our Faculty</span>
            <h1>Learn From the Best</h1>
            <p>Award-winning chefs from top hotels and international competitions.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="faculty-grid">
              {team.visitingFaculties.map((chef, i) => (
                <ScrollReveal key={i} delay={i * 150}>
                  <div className="faculty-card">
                    <div className="faculty-card__avatar">
                      <span>👨‍🍳</span>
                    </div>
                    <h3 className="faculty-card__name">{chef.name}</h3>
                    <p className="faculty-card__title">{chef.title}</p>
                    <hr className="gold-line" />
                    <ul className="faculty-card__achievements">
                      {chef.achievements.map((a, j) => (
                        <li key={j}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--gold)" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
