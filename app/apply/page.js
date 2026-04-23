import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import ContactForm from '../components/ContactForm';
import Image from 'next/image';
import Link from 'next/link';
import './apply.css';

export const metadata = {
  title: 'Apply Now',
  description: 'Apply to School of Baking and Pastry Technology. Start your culinary career with Nepal\'s premier baking school.',
};

export default function Apply() {
  return (
    <>
      <Navbar />
      <main className="page-enter">
        <section className="apply-hero">
          <div className="apply-hero__bg">
            <Image src="/images/student-pastry-creations.jpg" alt="Student creations" fill sizes="100vw" style={{objectFit:'cover'}} priority />
          </div>
          <div className="apply-hero__overlay"></div>
          <div className="container apply-hero__content">
            <span className="overline">Admissions</span>
            <h1>Start Your Culinary Journey</h1>
            <p>Take the first step towards becoming a professional baker or pastry chef.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="apply-layout">
              <ScrollReveal>
                <div className="apply-form-section">
                  <h2>Application Enquiry</h2>
                  <p className="apply-note">This is an enquiry form — our admissions team will contact you with details on fees, schedules, and next steps.</p>
                  <ContactForm />
                </div>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <aside className="apply-sidebar">
                  <div className="apply-sidebar__card">
                    <h3>Why Apply to SBPT?</h3>
                    <ul className="apply-reasons">
                      {['Nepal\'s first dedicated baking school','CTEVT-affiliated certification','Maximum 10 students per batch','90% hands-on practical training','5-star hotel internship opportunities','Job placement assistance'].map((r,i) => (
                        <li key={i}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="apply-sidebar__card apply-sidebar__card--dark">
                    <h4>⚡ Limited Seats</h4>
                    <p>Our batches are limited to 10 students. Programs fill up fast — apply early.</p>
                  </div>
                  <div className="apply-sidebar__card">
                    <h4>Need Help?</h4>
                    <p>Call <a href="tel:01-5592370"><strong>01-5592370</strong></a> or email <a href="mailto:sudanshah.chef@gmail.com"><strong>sudanshah.chef@gmail.com</strong></a></p>
                  </div>
                </aside>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
