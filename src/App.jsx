import React from 'react';
import './App.css';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Credentials from './components/Credentials.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';


function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Credentials />
      <Projects />
      <Contact />
      
      <footer className="footer">
        <p>© 2026 Vipin Yadav. Built with React.js</p>
      </footer>
    </div>
  );
}

export default App;
