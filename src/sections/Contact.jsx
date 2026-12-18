import { contact, personalInfo } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2>{contact.heading}</h2>
      <p>{contact.description}</p>
      <p>{contact.location}</p>

      <a href={`mailto:${contact.email}`}>
        {contact.email}
      </a>

      <a href={`tel:${contact.phone}`}>
        {personalInfo.displayPhone}
      </a>

      <div className="social-links">
        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}