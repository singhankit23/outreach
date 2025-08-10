import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Quick Links */}
        <div className="footer-section">
          <h3>QUICK LINKS</h3>
          <ul className="footer-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">Syllabus</a></li>
            <li><a href="#">Results</a></li>
            <li><a href="#">RTI</a></li>
            <li><a href="#">SC/ST Cell</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Feedback</a></li>
          </ul>
        </div>

        {/* Informations */}
        <div className="footer-section">
          <h3>INFORMATIONS</h3>
          <div className="info-columns">
            <ul className="footer-links">
              <li><a href="#">Downloads</a></li>
              <li><a href="#">Students</a></li>
              <li><a href="#">Academic</a></li>
              <li><a href="#">Calendar</a></li>
              <li><a href="#">Regulations and Curriculum</a></li>
              <li><a href="#">Dissertation</a></li>
              <li><a href="#">Formats</a></li>
            </ul>
            <ul className="footer-links">
              <li><a href="#">Faculty</a></li>
              <li><a href="#">Staff</a></li>
              <li><a href="#">JEE</a></li>
              <li><a href="#">Facilities</a></li>
              <li><a href="#">Fee Structure</a></li>
              <li><a href="#">NIRF</a></li>
            </ul>
          </div>
        </div>

        {/* Contact & Map */}
        <div className="footer-section">
          <h3>CONTACT US</h3>
          <address>
            National Institute of Technology Goa<br />
            Kottamoll Plateau, Cuncolim Municipal Area,<br />
            Salcete Taluka, South Goa District, Goa - 403703<br />
            Website: <a href="http://www.nitgoa.ac.in">www.nitgoa.ac.in</a>
          </address>
          
          <div className="visitor-counter">
            Visitor counter<br />
            <span className="counter">926659</span>
          </div>
          
          <div className="map-container">
            <p>View larger map</p>
            <div className="map-placeholder">
              <div className="map-overlay">
                <div className="map-text">National In- of Techno-</div>
                <div className="map-coordinates">[Bally 15]</div>
              </div>
              <div className="map-copyright">
                Map data ©2025 Terms
              </div>
            </div>
          </div>
          
          <h4 className="how-to-reach">HOW TO REACH</h4>
        </div>
      </div>
    </footer>
  );
};

export default Footer;