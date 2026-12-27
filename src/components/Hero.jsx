import React from 'react';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-badge">Open to Full-Stack Opportunities</div>
        <h1>
          Hi, I'm <span className="blue-text">Vipin Yadav</span>
          <br />
          <span className="orange-text">MERN Stack</span> Developer
        </h1>
        <p>
          I build clean, responsive web applications and scalable backend
          systems. Passionate about modern JavaScript, React, and solving
          real-world problems with code.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">Explore Projects</a>
          <a href="#contact" className="btn btn-outline">Contact Me</a>
        </div>
      </div>

      <div className="hero-card">
        <div className="hero-card-title">Quick Profile Snapshot</div>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-label">Primary Stack</span>
            <span className="stat-value">MERN Stack</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Backend Experience</span>
            <span className="stat-value">Node & Spring Boot</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Education</span>
            <span className="stat-value">Diploma in CSE</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Focus</span>
            <span className="stat-value">Full-Stack + GenAI</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
