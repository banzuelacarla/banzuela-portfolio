import React from 'react';
import './App.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-container">
      <div className="footer-wrapper">
        
        {/* Left Section: Identity */}
        <div className="footer-section-item identity">
          <h4 className="footer-name">Carla Jem Banzuela</h4>
          <p className="footer-tagline">Computer Engineering Student</p>
        </div>

        {/* Center Section: Social Links */}
        <div className="footer-section-item socials">
          <span className="footer-label">Connect</span>
          <div className="footer-links-row">
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
            <span className="footer-separator">•</span>
            <a href="https://linkedin.com/in/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        {/* Right Section: Action */}
        <div className="footer-section-item action">
          <button onClick={scrollToTop} className="modern-back-to-top">
            <span className="arrow">↑</span> BACK TO TOP
          </button>
        </div>

      </div>
      
      <div className="footer-copyright">
        <p>&copy; {new Date().getFullYear()} — All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;