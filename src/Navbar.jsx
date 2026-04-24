import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Closes the mobile menu when a link is clicked
  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      {/* Brand logo/name linking to Home */}
      <Link to="/" className="nav-brand" onClick={closeMenu}>
        Banzuela, C.
      </Link>

      {/* Hamburger Menu Icon */}
      <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      {/* Navigation Links */}
      <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
        <li><Link to="/" onClick={closeMenu}>Home</Link></li>
        <li><Link to="/about" onClick={closeMenu}>About</Link></li>
        <li><Link to="/education" onClick={closeMenu}>Education</Link></li>
        <li><Link to="/skills" onClick={closeMenu}>Skills</Link></li>
        <li><Link to="/projects" onClick={closeMenu}>Projects</Link></li>
        <li><Link to="/achievements" onClick={closeMenu}>Achievements</Link></li>
        <li><Link to="/competitions" onClick={closeMenu}>Competitions</Link></li>
        
        {/* NEW CERTIFICATES LINK ADDED HERE */}
        <li><Link to="/certificates" onClick={closeMenu}>Certificates</Link></li>
        
        <li><Link to="/leadership" onClick={closeMenu}>Leadership</Link></li>
        <li><Link to="/interests" onClick={closeMenu}>Interests</Link></li>
        <li><Link to="/resume" onClick={closeMenu}>Resume</Link></li>
        <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;