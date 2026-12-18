import { skills } from "../data/portfolio";

export default function TechStack() {
  return (
    <section id="skills" className="tech-stack-section">
      <h2>My Tech Stack</h2>

      {skills.map((group) => (
        <div key={group.category}>
          <h3>{group.category}</h3>

          <div className="technology-list">
            {group.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
      ))}

      {/* Interactive physics spheres will be added later */}
    </section>
  );
}