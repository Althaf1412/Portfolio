import { about } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="about-section">
      <h2>About Me</h2>

      {about.paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}

      <ul>
        {about.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </section>
  );
}