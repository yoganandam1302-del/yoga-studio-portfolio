import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        &copy; {new Date().getFullYear()} YOGA STUDIO by Yoganandam. All rights reserved.
      </div>
      <div className="footer-links">
        <a href="https://github.com/your-username" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://linkedin.com/in/your-username" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://twitter.com/your-username" target="_blank" rel="noopener noreferrer">Twitter</a>
      </div>
    </footer>
  );
};

export default Footer;
