import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import './partners.css';

export const metadata = {
  title: 'Partners & Endorsed Brands',
  description: 'SBPT partners with leading hotels, bakeries, and ingredient brands to provide internships, placements, and industry-standard training.',
};

const partners = [
  { name: 'Hyatt Regency Kathmandu', type: 'Internship Partner', emoji: '🏨' },
  { name: 'Soaltee Crowne Plaza', type: 'Internship Partner', emoji: '🏨' },
  { name: 'Kathmandu Marriott Hotel', type: 'Internship Partner', emoji: '🏨' },
  { name: 'Aloft Kathmandu', type: 'Placement Partner', emoji: '🏨' },
  { name: 'Radisson Hotel', type: 'Placement Partner', emoji: '🏨' },
  { name: 'Local Artisan Bakeries', type: 'Industry Partner', emoji: '🥐' },
];

export default function Partners() {
  return (
    <>
      <Navbar />
      <main className="page-enter">
        <section className="partners-hero">
          <div className="partners-hero__overlay"></div>
          <div className="container partners-hero__content">
            <span className="overline">Our Network</span>
            <h1>Partners &amp; Endorsed Brands</h1>
            <p>Strong industry connections that open doors for our graduates.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <ScrollReveal>
              <div className="section-header">
                <span className="overline">Internship & Placement Partners</span>
                <h2>Where Our Graduates Work</h2>
                <p>We maintain strong relationships with leading hotels and establishments for internships and job placements.</p>
              </div>
            </ScrollReveal>

            <div className="partners-grid">
              {partners.map((p, i) => (
                <ScrollReveal key={i} delay={i * 80}>
                  <div className="partner-card">
                    <span className="partner-card__emoji">{p.emoji}</span>
                    <h4>{p.name}</h4>
                    <span className="partner-card__type">{p.type}</span>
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
