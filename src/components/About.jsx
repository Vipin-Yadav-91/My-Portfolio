import React from 'react';

function About() {
  return (
    <section id="about" className="section">
      <div className="section-header">
        <div className="section-tag">WHO I AM</div>
        <h2 className="section-title">
          About <span>Me</span>
        </h2>
      </div>
      <div className="about-card">
        <p>
          I am a final-year{' '}
          <span className="about-highlight">Computer Science Engineering</span>{' '}
          diploma student focused on building practical, user-friendly software
          products.
        </p>
        <p>
          Currently upskilling in the{' '}
          <span className="orange-highlight">
            MERN Stack (MongoDB, Express.js, React.js, Node.js)
          </span>{' '}
          and Generative AI, I also have hands-on internship experience building
          full-stack web applications with{' '}
          <span className="about-highlight">Java & Spring Boot</span>.
        </p>
      </div>
    </section>
  );
}

export default About;
