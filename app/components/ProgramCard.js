'use client';
import Link from 'next/link';
import Image from 'next/image';
import './ProgramCard.css';

const programImages = {
  professional: '/images/student-pastry-creations.jpg',
  'three-months': '/images/danish-pastries.jpg',
  'six-weeks': '/images/croissants-golden.jpg',
  weekend: '/images/tarts-plate.jpg',
  'bread-making': '/images/pizza-trio.jpg',
  chocolatier: '/images/chocolate-croissant.jpg',
};

export default function ProgramCard({ course, index = 0 }) {
  const imgSrc = programImages[course.slug] || '/images/danish-pastries.jpg';

  return (
    <Link href={`/programs/${course.slug}`} className="program-card" id={`program-${course.slug}`}>
      <div className="program-card__image">
        <Image
          src={imgSrc}
          alt={course.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          style={{ objectFit: 'cover' }}
        />
        <div className="program-card__image-overlay"></div>
      </div>
      <div className="program-card__body">
        <div className="program-card__meta">
          <span className="program-card__duration">{course.duration}</span>
          <span className="program-card__level">{course.level}</span>
        </div>
        <h3 className="program-card__title">{course.shortTitle || course.title}</h3>
        <p className="program-card__desc">{course.tagline}</p>
        <div className="program-card__footer">
          <span className="program-card__schedule">{course.schedule}</span>
          <span className="program-card__arrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
