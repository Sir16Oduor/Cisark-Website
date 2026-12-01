import React from "react";
import { Link } from "react-router-dom"; 
// FIXED: No curly braces here because your data file uses `export default`
import services from "../data/services"; 
import ServiceCard from "../components/ServicesCard"; 
import "../style/Services.css"; 

function Services() {
  return (
    <main className="services-page">
      
      {/* 1. Main Services Section */}
      <section className="services-section">
        <div className="services-container">

          <div className="services-header">
            <span className="services-eyebrow">WHAT WE DO</span>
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
                image={s.image}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 2. Call to Action Banner */}
      <section className="services-cta">
        <div className="services-container">
          <h2>Ready to start your project?</h2>
          <p>Let our experienced team guide you from concept to completion.</p>
          <Link to="/contact" className="cta-btn">
            Request a Quote
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Services;