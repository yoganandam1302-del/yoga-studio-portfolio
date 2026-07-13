import React from 'react';

const Projects = () => {
  const myProjects = [
    {
      title: "CRICPLUSE",
      description: "A comprehensive cricket platform with real-time updates and analytics.",
      tags: ["React", "Node.js", "API"],
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "AGROGEN",
      description: "An innovative agricultural solution designed to optimize farming through data.",
      tags: ["Web", "Agriculture", "Data"],
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "TERAX AI",
      description: "A futuristic AI application leveraging machine learning for advanced predictions.",
      tags: ["Python", "AI", "Machine Learning"],
      liveLink: "#",
      githubLink: "#"
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2 className="projects-title">Featured Projects</h2>
      <div className="projects-grid">
        {myProjects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-image-placeholder">
              [Image / Demo Video]
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex}>{tag}</span>
                ))}
              </div>
              <div className="project-buttons">
                <a href={project.liveLink} className="proj-btn live" target="_blank" rel="noopener noreferrer">Live Demo</a>
                <a href={project.githubLink} className="proj-btn github" target="_blank" rel="noopener noreferrer">Source Code</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
