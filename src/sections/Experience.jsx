import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <h2>Professional Experience</h2>

      {experience.map((item) => (
        <article key={item.id}>
          <span>{item.duration}</span>
          <h3>{item.role}</h3>
          <h4>{item.company}</h4>

          <ul>
            {item.responsibilities.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>

          {item.certificate && (
            <a
              href={item.certificate}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Certificate
            </a>
          )}
        </article>
      ))}
    </section>
  );
}