import React from 'react';

// 👇 Naya project add karne ke liye niche array mein ek naya object add karein
const projectsData = [
  {
    category: 'Full-Stack Project',
    title: 'HR Synergy (HRMS)',
    description:
      'A full-stack Human Resource Management System built during summer internship to manage employee records, attendance, and roles efficiently.',
    tech: 'Java • Spring Boot • REST API • Render',
    github: 'https://github.com/Vipin-Yadav-91',
    live: 'https://hrms-project-3-uhgc.onrender.com/',
  },
  {
    category: 'Frontend Clone',
    title: 'Blinkit UI Clone',
    description:
      'A clean, responsive quick-commerce storefront layout featuring product grids, category cards, and smooth hover transitions.',
    tech: 'HTML • CSS Flexbox • JavaScript',
    github: 'https://github.com/Vipin-Yadav-91',
    live: '#',
  },
  {
    category: 'Interactive Tool',
    title: 'Responsive Calculator',
    description:
      'A modern web calculator designed with responsive CSS layout and smooth interactive arithmetic operations.',
    tech: 'HTML • CSS • JavaScript',
    github: '#',
    live: '#',
  },
];

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-header">
        <div className="section-tag">PORTFOLIO</div>
        <h2 className="section-title">
          Featured <span>Projects</span>
        </h2>
      </div>
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div key={index} className="project-card">
            <div>
              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">{project.tech}</div>
            </div>
            <div className="project-links">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="link-btn link-github"
              >
                GitHub
              </a>
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="link-btn link-live"
              >
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
