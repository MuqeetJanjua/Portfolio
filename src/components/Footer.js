import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const year = new Date().getFullYear();
  const location = useLocation();

  const handleBack = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-inner">
        <p className="footer-copy">© {year} Muqeet Ahmad</p>
        <div className="footer-actions">
          {location.pathname !== '/' && (
            <Link to="/" className="footer-link">
              ← Home
            </Link>
          )}
          <button type="button" className="footer-back" onClick={handleBack}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
