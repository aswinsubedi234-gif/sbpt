import { courses } from '../../data/courses';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ScrollReveal from '../../components/ScrollReveal';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import './course-detail.css';

export async function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const course = courses.find(c => c.slug === slug);
  if (!course) return {};
  return {
    title: course.title,
    description: `${course.description.slice(0, 155)}...`,
  };
}

export default async function CourseDetail({ params }) {
  const { slug } = await params;
  const course = courses.find(c => c.slug === slug);
  if (!course) notFound();

  const otherCourses = courses.filter(c => c.slug !== slug).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.description,
    provider: {
      '@type': 'EducationalOrganization',
      name: 'School of Baking and Pastry Technology',
      url: 'https://schoolofbakingandpastry.com.np'
    },
    timeRequired: course.duration,
    educationalCredentialAwarded: course.certification
  };

  return (
    <>
      <Navbar />
      <main className="page-enter">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        {/* Hero */}
        <section className="course-hero">
          <div className="course-hero__overlay"></div>
          <div className="container course-hero__content">
            <Link href="/programs" className="course-hero__back">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
              All Programs
            </Link>
            <span className="overline">{course.level} · {course.duration}</span>
            <h1>{course.title}</h1>
            <p className="course-hero__tagline">{course.tagline}</p>
            <div className="course-hero__badges">
              <span className="course-hero__badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                {course.hours}
              </span>
              <span className="course-hero__badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                {course.maxStudents} Students Max
              </span>
              <span className="course-hero__badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                {course.schedule}
              </span>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="section">
          <div className="container">
            <div className="course-layout">
              {/* Left Content */}
              <div className="course-main">
                <ScrollReveal>
                  <div className="course-block">
                    <h2>About This Program</h2>
                    <hr className="gold-line gold-line--left" />
                    <p>{course.description}</p>
                  </div>
                </ScrollReveal>

                {/* Highlights */}
                <ScrollReveal delay={100}>
                  <div className="course-block">
                    <h3>Program Highlights</h3>
                    <ul className="course-highlights">
                      {course.highlights.map((h, i) => (
                        <li key={i}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>

                {/* Curriculum */}
                <ScrollReveal delay={200}>
                  <div className="course-block">
                    <h3>Curriculum Overview</h3>
                    <div className="course-curriculum">
                      {course.curriculum.map((mod, i) => (
                        <div key={i} className="course-module">
                          <div className="course-module__header">
                            <span className="course-module__number">{String(i + 1).padStart(2, '0')}</span>
                            <h4>{mod.module}</h4>
                          </div>
                          <div className="course-module__topics">
                            {mod.topics.map((t, j) => (
                              <span key={j} className="course-module__topic">{t}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>

                {/* Eligibility */}
                <ScrollReveal delay={100}>
                  <div className="course-block">
                    <h3>Eligibility</h3>
                    <p>{course.eligibility}</p>
                  </div>
                </ScrollReveal>

                {course.internship && (
                  <ScrollReveal delay={100}>
                    <div className="course-block course-block--highlight">
                      <h3>🏨 Internship Opportunity</h3>
                      <p>{course.internship}</p>
                    </div>
                  </ScrollReveal>
                )}
              </div>

              {/* Sidebar */}
              <aside className="course-sidebar">
                <ScrollReveal delay={300}>
                  <div className="course-sidebar__card">
                    <div className="course-sidebar__icon">{course.icon}</div>
                    <h3 className="course-sidebar__title">{course.shortTitle}</h3>

                    <div className="course-sidebar__info">
                      <div className="course-sidebar__row">
                        <span>Duration</span>
                        <strong>{course.duration}</strong>
                      </div>
                      <div className="course-sidebar__row">
                        <span>Hours</span>
                        <strong>{course.hours}</strong>
                      </div>
                      <div className="course-sidebar__row">
                        <span>Schedule</span>
                        <strong>{course.schedule}</strong>
                      </div>
                      <div className="course-sidebar__row">
                        <span>Batch Size</span>
                        <strong>{course.maxStudents} students</strong>
                      </div>
                      <div className="course-sidebar__row">
                        <span>Intake</span>
                        <strong>{course.intake}</strong>
                      </div>
                      <div className="course-sidebar__row">
                        <span>Certification</span>
                        <strong>{course.certification}</strong>
                      </div>
                    </div>

                    <Link href="/apply" className="btn btn--primary" style={{width: '100%'}}>Apply Now</Link>
                    <Link href="/contact" className="btn btn--outline-dark" style={{width: '100%', marginTop: '12px'}}>Contact for Fee Details</Link>
                  </div>
                </ScrollReveal>
              </aside>
            </div>
          </div>
        </section>

        {/* Other Programs */}
        <section className="section section--cream">
          <div className="container">
            <ScrollReveal>
              <div className="section-header">
                <span className="overline">Explore More</span>
                <h2>Other Programs You May Like</h2>
              </div>
            </ScrollReveal>
            <div className="course-related-grid">
              {otherCourses.map((c, i) => (
                <ScrollReveal key={c.id} delay={i * 100}>
                  <Link href={`/programs/${c.slug}`} className="course-related">
                    <span className="course-related__icon">{c.icon}</span>
                    <h4>{c.shortTitle}</h4>
                    <p>{c.duration} · {c.level}</p>
                  </Link>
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
