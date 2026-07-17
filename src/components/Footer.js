import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          <span className="footer-brand">Muqeet Ahmad</span>
          <span className="footer-sep">·</span>
          <span>&copy; {year}</span>
        </p>
        <div className="footer-links">
          <a href="https://github.com/MuqeetJanjua" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/muqeet-ahmad-ma/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:muqeetahmad25@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
