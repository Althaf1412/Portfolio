import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "../../data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <h2>{personalInfo.name}</h2>
        <p>{personalInfo.title}</p>
      </div>

      <div className="footer-socials">
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <Github size={20} />
        </a>

        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <Linkedin size={20} />
        </a>

        <a
          href={`mailto:${personalInfo.email}`}
          aria-label="Email"
        >
          <Mail size={20} />
        </a>
      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} {personalInfo.name}. All rights reserved.
        </p>

        <a href="#home" className="back-to-top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}