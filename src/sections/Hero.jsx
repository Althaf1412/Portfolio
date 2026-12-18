import { personalInfo } from "../data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <p>Hello, I'm</p>
        <h1>{personalInfo.name}</h1>
        <h2>{personalInfo.title}</h2>
        <p>{personalInfo.description}</p>

        <div className="hero-actions">
          <a href="#projects">Explore My Work</a>
          <a href={personalInfo.resume} download>
            Download Resume
          </a>
        </div>
      </div>

      <div className="hero-scene">
        {/* Interactive 3D workspace will be added here */}
      </div>
    </section>
  );
}