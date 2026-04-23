import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import ContactForm from '../components/ContactForm';
import { schoolInfo } from '../data/team';
import Image from 'next/image';
import './contact.css';

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with SBPT. Visit us at Kumaripati, Lalitpur, Nepal. Call 01-5592370 or email sudanshah.chef@gmail.com.',
};

export default function Contact() {
  return (
    <>
      <Navbar />
      <main className="page-enter">
        <section className="contact-hero">
          <div className="contact-hero__bg">
            <Image src="/images/pain-au-chocolat.jpg" alt="Pastries" fill sizes="100vw" style={{objectFit:'cover'}} priority />
          </div>
          <div className="contact-hero__overlay"></div>
          <div className="container contact-hero__content">
            <span className="overline">Get in Touch</span>
            <h1>We&apos;d Love to Hear From You</h1>
            <p>Have questions about our programs? Ready to start your journey? Reach out — we&apos;re here to help.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="contact-grid">
              <ScrollReveal>
                <div className="contact-info">
                  <h2>Contact Information</h2>
                  <hr className="gold-line gold-line--left" />
                  <p>Feel free to visit our campus, give us a call, or send us an email. We respond within 24 hours.</p>
                  <div className="contact-items">
                    <div className="contact-item">
                      <div className="contact-item__icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      </div>
                      <div><h4>Visit Us</h4><p>{schoolInfo.address}</p></div>
                    </div>
                    <div className="contact-item">
                      <div className="contact-item__icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                      </div>
                      <div><h4>Call Us</h4><p><a href={`tel:${schoolInfo.phone}`}>{schoolInfo.phone}</a></p></div>
                    </div>
                    <div className="contact-item">
                      <div className="contact-item__icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                      </div>
                      <div><h4>Email Us</h4><p><a href={`mailto:${schoolInfo.email}`}>{schoolInfo.email}</a></p></div>
                    </div>
                  </div>
                  <div className="contact-social">
                    <h4>Follow Us</h4>
                    <div className="contact-social__links">
                      <a href={schoolInfo.social.facebook} target="_blank" rel="noopener noreferrer" className="contact-social__link">Facebook</a>
                      <a href={schoolInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="contact-social__link">Instagram</a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <div className="contact-form-wrapper">
                  <h3>Send Us a Message</h3>
                  <ContactForm />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="contact-map">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.3!2d85.3206!3d27.6724!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zKumaripati, Lalitpur!5e0!3m2!1sen!2snp!4v1" width="100%" height="400" style={{border:0}} allowFullScreen="" loading="lazy" title="SBPT Location"></iframe>
        </section>
      </main>
      <Footer />
    </>
  );
}
