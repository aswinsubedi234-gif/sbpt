import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import FAQAccordion from '../components/FAQAccordion';
import { faqs } from '../data/faqs';
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Frequently Asked Questions',
  description: 'Get answers to common questions about SBPT programs, eligibility, fees, internships, and admissions.',
};

export default function FAQs() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer }
    }))
  };

  return (
    <>
      <Navbar />
      <main className="page-enter">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <section style={{position: 'relative', height: '50vh', minHeight: '360px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 0}}>
            <Image src="/images/kitchen-lab.jpg" alt="SBPT Kitchen" fill sizes="100vw" style={{objectFit:'cover'}} priority />
          </div>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(26,26,26,0.5) 0%, rgba(26,26,26,0.85) 100%)', zIndex: 1}}></div>
          <div className="container" style={{position: 'relative', zIndex: 2, textAlign: 'center'}}>
            <span className="overline">FAQs</span>
            <h1 style={{color: 'var(--cream)', fontSize: 'var(--text-5xl)', marginBottom: 'var(--space-md)'}}>Frequently Asked Questions</h1>
            <p style={{color: 'var(--cream-muted)', fontSize: 'var(--text-lg)', maxWidth: '550px', margin: '0 auto'}}>Everything you need to know about studying at SBPT.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <ScrollReveal>
              <FAQAccordion items={faqs} />
            </ScrollReveal>
          </div>
        </section>

        <section className="section section--cream" style={{textAlign: 'center'}}>
          <div className="container container--narrow">
            <ScrollReveal>
              <h2>Still Have Questions?</h2>
              <p style={{color: 'var(--chocolate-mid)', marginBottom: 'var(--space-2xl)'}}>Our admissions team is happy to help with any questions not covered here.</p>
              <Link href="/contact" className="btn btn--primary btn--lg">Contact Us</Link>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
