import React from "react";

function ServiceCard({ title, description, image }) {
  return (
    <article className="service-card">
      
      {/* It will now dynamically pull the image from the data file */}
      {image && (
        <div className="service-card-image">
          <img src={image} alt={title} />
        </div>
      )}

      <div className="service-card-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <a href="/contact" className="service-link">Learn More →</a>
      </div>

    </article>
  );
}

export default ServiceCard;
