import React from 'react';

function Contact() {
  return (
    <section id="contact" className="section section-alt">
      <div className="contact-card">
        <h2>Let's Work Together!</h2>
        <p>
          Looking for a dedicated MERN Stack or Full-Stack Developer? Feel free
          to connect for internships, jobs, or project collaborations.
        </p>
        <div className="contact-links">
          <a href="mailto:vipin9120308330@gmail.com" className="btn btn-white">
            Email Me
          </a>
          <a
            href="https://github.com/Vipin-Yadav-91"
            target="_blank"
            rel="noreferrer"
            className="btn btn-white-outline"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/vipin-yadav-948028388
"
            target="_blank"
            rel="noreferrer"
            className="btn btn-white-outline"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>  
  );
}

export default Contact;
