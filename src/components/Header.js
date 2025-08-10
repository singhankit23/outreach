import React, { useState } from 'react';
import './Header.css';

const navItems = [
  'Home',
  'Administration',
  'Academics',
  'Admissions',
  'Training & Placement',
  'People',
  'Research',
  'Outreach Activities',
  'NIRF',
  'Alumni',
  'Fee payment'
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <header className="header">
      {/* Top bar */}
      <div className="top-bar">
        <div className="top-bar-content">
          <div className="language-selector">
            <span>Select Language</span>
            <span className="dropdown-icon">▼</span>
            <span>Powered by Google</span>
          </div>
          <div className="top-links">
            <a href="#">Home</a>
            <a href="#">Tenders</a>
            <a href="#">G.I.A.N</a>
            <a href="#">Webmail</a>
          </div>
        </div>
      </div>

      {/* Institute name */}
      <div className="institute-name">
        <div className="institute-name-content">
          <div className="english-name">National Institute of Technology Goa</div>
          <div className="hindi-name">राष्ट्रीय प्रौद्योगिकी संस्थान गोवा</div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="main-nav">
        <div className="main-nav-container">
          <div className="all-nav-links">
            {navItems.map((item, idx) => (
              <a href="#" key={idx}>{item}</a>
            ))}
          </div>
          <button className="mobile-toggle" onClick={toggleMobileMenu}>
            <div className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>
        {/* Mobile menu */}
        <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-links">
            {navItems.map((item, idx) => (
              <a href="#" key={idx}>{item}</a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;