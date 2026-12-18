import { services } from "../data/portfolio";

export default function WhatIDo() {
  return (
    <section id="services" className="services-section">
      <h2>What I Do</h2>

      {services.map((service) => (
        <article key={service.id}>
          <span>{service.number}</span>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </article>
      ))}
    </section>
  );
}