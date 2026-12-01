
import React from "react";

function ServiceCard({ title, description }) {
  return (
    <article className="service-card">
      <div className="service-card-content">
        <h3>{title}</h3>

        <p>{description}</p>

        <a href="/contact" className="service-link">
          Learn More →
        </a>
      </div>
    </article>
  );
}

export default ServiceCard;
