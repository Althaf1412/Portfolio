import { education, certifications } from "../data/portfolio";

export default function Education() {
  return (
    <section id="education" className="education-section">
      <h2>Education & Certifications</h2>

      {education.map((item) => (
        <article key={item.id}>
          <h3>{item.degree}</h3>
          <p>{item.institution}</p>
          <p>{item.duration}</p>
          <p>{item.gradeLabel}: {item.grade}</p>
        </article>
      ))}

      <h3>Professional Certifications</h3>

      {certifications.map((item) => (
        <article key={item.id}>
          <h4>{item.title}</h4>
          <p>{item.institution}</p>
          <p>{item.duration}</p>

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