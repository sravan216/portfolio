import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-info">
          <p>&copy; {new Date().getFullYear()} Kambala Sravan Kumar. All rights reserved.</p>
          <p className="footer-contact">📧 sravankambala2006@gmail.com | 📱 6302616117</p>
        </div>
        <div className="social-links">
          <a href="https://github.com/dashboard" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/kambala-sravan-814a0837b" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="/login" className="admin-link">🔐</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
