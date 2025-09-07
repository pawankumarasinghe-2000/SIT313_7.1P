import React from 'react';
import './styling/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="upper-section">
    <div className="left">
      <h2>Explore</h2>
      <ul>
        <li>Home</li>
        <li>Questions</li>
        <li>Articles</li>
        <li>Tutorials</li>
      </ul>
    </div>
    <div className="middle">
      <h2>Support</h2>
      <ul>
        <li>FAQs</li>
        <li>Help Center</li>
        <li>Contact Us</li>
      </ul>
    </div>
    <div className="right">
      <h2>Stay Connected</h2>
      <div className="social-icons">
        <i className="fa-brands fa-facebook"></i>
        <i className="fa-brands fa-twitter"></i>
        <i className="fa-brands fa-instagram"></i>
        
      </div>
    </div>
      </div>
      <div className="lower-section">
        <div className="title">
          <h2>Dev@deakin 2025</h2>
        </div>
        <div className="links">
          <h3>Privacy Policy</h3>
          <h3>Terms</h3>
          <h3>Code of Conduct</h3>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
