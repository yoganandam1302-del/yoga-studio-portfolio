import React from 'react';

const Navbar = ({ theme, toggleTheme }) => {
  return (
    <nav className="navbar">
      <div className="logo-container">
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <svg className="logo-svg" viewBox="0 0 240 50" fill="currentColor">
            <text x="10" y="35" fontFamily="'Space Grotesk', sans-serif" fontSize="28" fontWeight="bold" fill="var(--title-color)">YOGA STUDIO</text>
          </svg>
        </a>
      </div>
      
      <div className="nav-right-container">
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === 'dark' ? 'LIGHT MODE' : 'DARK MODE'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
