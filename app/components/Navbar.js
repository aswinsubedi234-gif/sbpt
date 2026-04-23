'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './Navbar.css';

const navLinks = [
  { label: 'About', href: '/about' },
  {
    label: 'Programs',
    href: '/programs',
    children: [
      { label: 'Professional Diploma (6 Months)', href: '/programs/professional' },
      { label: '3-Month Certificate', href: '/programs/three-months' },
      { label: '6-Week Intensive', href: '/programs/six-weeks' },
      { label: 'Weekend Program', href: '/programs/weekend' },
      { label: 'Artisan Bread Making', href: '/programs/bread-making' },
      { label: 'Chocolatier Program', href: '/programs/chocolatier' },
    ],
  },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${mobileOpen ? 'navbar--open' : ''}`}>
      <div className="container navbar__inner">
        <Link href="/" className="navbar__logo" aria-label="SBPT Home">
          <Image src="/images/logo.png" alt="School of Baking and Pastry Technology" width={200} height={60} priority className="navbar__logo-img" />
        </Link>

        <ul className="navbar__links">
          {navLinks.map((link) => (
            <li
              key={link.label}
              className={`navbar__item ${link.children ? 'navbar__item--dropdown' : ''}`}
              onMouseEnter={() => link.children && setDropdownOpen(link.label)}
              onMouseLeave={() => link.children && setDropdownOpen(null)}
            >
              <Link href={link.href} className="navbar__link">{link.label}</Link>
              {link.children && dropdownOpen === link.label && (
                <ul className="navbar__dropdown">
                  {link.children.map((child) => (
                    <li key={child.label}>
                      <Link href={child.href} className="navbar__dropdown-link">{child.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <Link href="/apply" className="navbar__cta btn btn--primary">Apply Now</Link>

        <button className="navbar__toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile ${mobileOpen ? 'navbar__mobile--open' : ''}`}>
        <ul className="navbar__mobile-links">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>{link.label}</Link>
              {link.children && (
                <ul className="navbar__mobile-sub">
                  {link.children.map((child) => (
                    <li key={child.label}>
                      <Link href={child.href} className="navbar__mobile-sublink" onClick={() => setMobileOpen(false)}>{child.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <Link href="/apply" className="btn btn--primary" style={{width:'100%',marginTop:'var(--space-lg)'}} onClick={() => setMobileOpen(false)}>Apply Now</Link>
      </div>
    </nav>
  );
}
