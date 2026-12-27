import React from 'react';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Vipin<span>.dev</span>
      </div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact" className="nav-cta">Hire Me</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
