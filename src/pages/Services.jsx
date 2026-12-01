
import React from "react";
import services from "../data/Services";
import ServiceCard from "../components/ServicesCard";

function Services() {
  return (
    <section className="services-section">
      <div className="services-container">

        <div className="services-header">
          <span>WHAT WE DO</span>

          <h1>Our Professional Services</h1>

          <p>
            We provide integrated construction consultancy and
            engineering solutions, delivering quality and value
            throughout every stage of a project.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s) => (
            <ServiceCard
              key={s.id}
              title={s.title}
              description={s.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;
