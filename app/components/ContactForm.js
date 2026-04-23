'use client';
import { useState } from 'react';
import './ContactForm.css';

export default function ContactForm({ variant = 'default' }) {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', program: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="contact-form__success">
        <div className="contact-form__success-icon">✓</div>
        <h3>Thank You!</h3>
        <p>We&apos;ve received your enquiry and will get back to you within 24 hours.</p>
      </div>
    );
  }

  return (
    <form className={`contact-form contact-form--${variant}`} onSubmit={handleSubmit}>
      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="cf-name" className="contact-form__label">Full Name</label>
          <input
            id="cf-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            required
            className="contact-form__input"
          />
        </div>
        <div className="contact-form__field">
          <label htmlFor="cf-email" className="contact-form__label">Email Address</label>
          <input
            id="cf-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
            className="contact-form__input"
          />
        </div>
      </div>

      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="cf-phone" className="contact-form__label">Phone Number</label>
          <input
            id="cf-phone"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+977 98XXXXXXXX"
            className="contact-form__input"
          />
        </div>
        <div className="contact-form__field">
          <label htmlFor="cf-program" className="contact-form__label">Program of Interest</label>
          <select
            id="cf-program"
            name="program"
            value={formData.program}
            onChange={handleChange}
            className="contact-form__input contact-form__select"
          >
            <option value="">Select a program</option>
            <option value="professional">Professional Diploma (6 Months)</option>
            <option value="three-months">3-Month Certificate</option>
            <option value="six-weeks">6-Week Intensive</option>
            <option value="weekend">Weekend Program</option>
            <option value="bread-making">Artisan Bread Making</option>
            <option value="chocolatier">Chocolatier Program</option>
          </select>
        </div>
      </div>

      <div className="contact-form__field">
        <label htmlFor="cf-message" className="contact-form__label">Message</label>
        <textarea
          id="cf-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your goals and any questions you have..."
          rows={5}
          className="contact-form__input contact-form__textarea"
        />
      </div>

      <button type="submit" className="btn btn--primary btn--lg contact-form__submit">
        Send Enquiry
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
      </button>
    </form>
  );
}
