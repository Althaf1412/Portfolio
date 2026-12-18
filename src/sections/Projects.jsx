import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2>Selected Work</h2>

      {projects.map((project) => (
        <article key={project.id}>
          <span>{project.number}</span>
          <h3>{project.title}</h3>
          <h4>{project.subtitle}</h4>
          <p>{project.description}</p>

          <div className="project-technologies">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source Code
            </a>
          )}

          {project.private && <p>Private Client Project</p>}
        </article>
      ))}
    </section>
  );
}