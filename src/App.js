import React from 'react';

const projects = [
  {
    title: 'Project One',
    description: 'Description of project one.',
    link: 'https://github.com/nikitadudani/project-one',
  },
  {
    title: 'Project Two',
    description: 'Description of project two.',
    link: 'https://github.com/nikitadudani/project-two',
  },
];

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: 'auto', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1>NIKITA DUDANI</h1>
        <p>Full Stack Developer | React Enthusiast</p>
      </header>

      <section style={{ marginBottom: '40px' }}>
        <h2>About Me</h2>
        <p>
          Hello! I'm a passionate web developer with experience in building applications using React, Node.js, and more.
          I love creating clean and efficient code.
        </p>
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2>Projects</h2>
        {projects.map((project, index) => (
          <div key={index} style={{ marginBottom: '20px' }}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">View on GitHub</a>
          </div>
        ))}
      </section>

      <section>
        <h2>Contact</h2>
        <p>Email: your.email@example.com</p>
        <p>LinkedIn: <a href="https://linkedin.com/in/nikitadudani" target="_blank" rel="noopener noreferrer">linkedin.com/in/nikitadudani</a></p>
        <p>GitHub: <a href="https://github.com/nikitadudani" target="_blank" rel="noopener noreferrer">github.com/nikitadudani</a></p>
      </section>
    </div>
  );
}

export default App;
