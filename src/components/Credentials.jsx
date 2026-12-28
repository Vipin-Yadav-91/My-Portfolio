import React, { useState, useEffect } from 'react';

const certificates = [
  {
    id: 1,
    title: 'Java with Spring Boot Summer Internship',
    issuer: 'Softpro Pvt. Ltd., Lucknow',
    image: '/certificates/certf2.png',
  },
  {
    id: 2,
    title: 'Employability Skills:Job Ready with AI',
    issuer: 'Wadhwani Foundation',
    image: '/certificates/certf1.png',
  },
  {
    id: 3,
    title: 'Completion Certificate ',
    issuer: 'SoftPro India',
    image: '/certificates/certf3.png',
  },
  {
    id: 4,
    title: 'Certificate of participation',
    issuer: 'Digi Coder',
    image: '/certificates/certf4.png',
  },
];

function Credentials() {
  const [current, setCurrent] = useState(0);

  // Har 4 second mein auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % certificates.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? certificates.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % certificates.length);
  };

  return (
    <section id="credentials" className="credentials-section">
      {/* Section Header */}
      <div className="cred-header">
        <span className="cred-eyebrow">My Journey</span>
        <h2 className="cred-main-title">
          Education & <span>Experience</span>
        </h2>
      </div>

      {/* Education & Experience Two-Column Cards */}
      <div className="edu-exp-grid">
        {/* Education Column */}
        <div className="cred-col">
          <h3 className="cred-col-heading">
            <span className="col-dot blue-dot"></span> Education
          </h3>

          <div className="timeline-card blue-accent">
            <div className="card-top">
              <span className="pill-badge blue-pill">2024 – 2027 (Final Year)</span>
            </div>
            <h4>Polytechnic Diploma in Computer Science</h4>
            <p className="inst-name">Govt. Polytechnic Sikandra, Kanpur Dehat (BTEUP)</p>
            <p className="inst-meta">Lateral Entry • 1st–4th Sem Score: 1104 / 1450</p>
          </div>

          <div className="timeline-card blue-accent">
            <div className="card-top">
              <span className="pill-badge blue-pill">2025</span>
            </div>
            <h4>Class 12th (Intermediate)</h4>
            <p className="inst-name">UP Board</p>
            <p className="inst-meta">Mathematics & Science stream</p>
          </div>

          <div className="timeline-card blue-accent">
            <div className="card-top">
              <span className="pill-badge blue-pill">Completed</span>
            </div>
            <h4>Class 10th (High School)</h4>
            <p className="inst-name">CBSE Board</p>
          </div>
        </div>

        {/* Experience Column */}
        <div className="cred-col">
          <h3 className="cred-col-heading">
            <span className="col-dot orange-dot"></span> Experience
          </h3>

          <div className="timeline-card orange-accent">
            <div className="card-top">
              <span className="pill-badge orange-pill">July 2026</span>
            </div>
            <h4>Java & Spring Boot Intern</h4>
            <p className="inst-name">Softpro Pvt. Ltd., Lucknow</p>
            <p className="inst-meta">
              Built and deployed <strong>HR Synergy</strong>, a full-stack HRMS using Java,
              Spring Boot, Thymeleaf, Bootstrap, and SQL. Handled backend APIs, database
              integration, and live hosting on Render.
            </p>
          </div>

          <div className="timeline-card orange-accent">
            <div className="card-top">
              <span className="pill-badge orange-pill">2026 – Present</span>
            </div>
            <h4>MERN Stack & GenAI Trainee</h4>
            <p className="inst-name">QSpiders, Sector 16, Noida</p>
            <p className="inst-meta">
              6-month hands-on training covering HTML, CSS, JavaScript, React.js, Node.js,
              Express.js, MongoDB, and Generative AI integration.
            </p>
          </div>
        </div>
      </div>

      {/* Certificates Carousel */}
      <div className="cert-section">
        <div className="cred-header" style={{ marginBottom: '28px' }}>
          <span className="cred-eyebrow">Achievements</span>
          <h2 className="cred-main-title">
            My <span>Certificates</span>
          </h2>
        </div>

        <div className="cert-carousel-card">
          <button
            className="nav-arrow arrow-left"
            onClick={prevSlide}
            aria-label="Previous certificate"
          >
            ❮
          </button>

          <div className="cert-frame">
            <img
              key={certificates[current].id}
              src={certificates[current].image}
              alt={certificates[current].title}
              className="cert-image-fit"
            />
          </div>

          <button
            className="nav-arrow arrow-right"
            onClick={nextSlide}
            aria-label="Next certificate"
          >
            ❯
          </button>

          <div className="cert-info-bar">
            <div>
              <h4>{certificates[current].title}</h4>
              <p>{certificates[current].issuer}</p>
            </div>
            <span className="cert-counter">
              {current + 1} / {certificates.length}
            </span>
          </div>
        </div>

        {/* Dots */}
        <div className="carousel-dots">
          {certificates.map((cert, index) => (
            <button
              key={cert.id}
              className={`c-dot ${index === current ? 'c-dot-active' : ''}`}
              onClick={() => setCurrent(index)}
              aria-label={`Go to certificate ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Credentials;
