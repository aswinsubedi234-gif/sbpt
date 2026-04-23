'use client';
import { useState } from 'react';
import './FAQAccordion.css';

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <div
          key={item.id || i}
          className={`faq-item ${openIndex === i ? 'faq-item--open' : ''}`}
        >
          <button
            className="faq-item__trigger"
            onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
            aria-expanded={openIndex === i}
          >
            <span className="faq-item__number">{String(i + 1).padStart(2, '0')}</span>
            <span className="faq-item__question">{item.question}</span>
            <span className="faq-item__icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19" className="faq-item__icon-v" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </span>
          </button>
          <div className="faq-item__panel">
            <div className="faq-item__answer">
              <p>{item.answer}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
