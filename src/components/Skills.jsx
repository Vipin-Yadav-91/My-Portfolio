import React from 'react';

// 👇 Naya skill add karne ke liye bas niche ek naya { name, level } object add karein
const skillsList = [
  { name: 'HTML5', level: 'Strong' },
  { name: 'CSS3 & Flexbox', level: 'Strong' },
  { name: 'JavaScript', level: 'Intermediate' },
  { name: 'React.js', level: 'Learning' },
  { name: 'Node.js', level: 'MERN' },
  { name: 'Express.js', level: 'MERN' },
  { name: 'MongoDB', level: 'MERN' },
  { name: 'Java & Spring Boot', level: 'Project' },
  { name: 'SQL (Basic)', level: 'Basic' },
  { name: 'Bootstrap', level: 'Strong' },
  { name: 'Git & GitHub', level: 'Tools' },
  { name: 'VS Code', level: 'Tools' },
];

function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="section-header">
        <div className="section-tag">TECH STACK</div>
        <h2 className="section-title">
          My <span>Skills</span>
        </h2>
      </div>
      <div className="skills-grid">
        {skillsList.map((skill, index) => (
          <div key={index} className="skill-card">
            <span className="skill-name">{skill.name}</span>
            <span className="skill-level">{skill.level}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
