import React from 'react';
import '../styles/Layout.css';

const SiteFooter = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>© 2025 Sports World</div>
        <div className="footer-links">
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
          <a href="/help">Help</a>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;


