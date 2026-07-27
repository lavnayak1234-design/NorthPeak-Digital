import React from 'react';
import { FaTwitter, FaGithub, FaLinkedin, FaDribbble } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand Info */}
          <div className="footer-brand">
            <a href="#hero" className="logo">
              <div className="logo-icon">N</div>
              <span>NorthPeak<span style={{ color: 'var(--accent-primary)' }}>.</span></span>
            </a>
            <p>
              We build responsive websites, modern web applications and digital experiences that help businesses grow online.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4>Navigation</h4>
            <ul className="footer-links">
              <li><a href="#hero">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#why-us">Why Us</a></li>
              <li><a href="#process">Process</a></li>
            </ul>
          </div>

          {/* Offerings */}
          <div className="footer-column">
            <h4>Capabilities</h4>
            <ul className="footer-links">
              <li><a href="#services">Web Architecture</a></li>
              <li><a href="#services">Mobile Applications</a></li>
              <li><a href="#services">UI/UX Systems</a></li>
              <li><a href="#pricing">Pricing Plans</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="footer-column">
            <h4>Connect</h4>
            <div className="social-links" style={{ marginBottom: '16px' }}>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Dribbble">
                <FaDribbble />
              </a>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              San Francisco, CA &amp; Remote
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            &copy; {currentYear} NorthPeak Digital LLC. All rights reserved.
          </div>
          <div className="footer-credit">
            Built for <a href="https://digitalheroes.com" target="_blank" rel="noopener noreferrer">Digital Heroes</a> Training Task
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
