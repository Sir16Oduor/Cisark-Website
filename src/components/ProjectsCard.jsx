// src/components/ProjectCard.jsx
import React from "react";

export default function ProjectCard({ title, client, role, value, description, image }) {
  return (
    <article className="project-card">
      {image && (
        <div className="project-card-image">
          <img src={image} alt={title} />
        </div>
      )}
      
      <div className="project-card-content">
        <span className="project-client">{client}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        
        <div className="project-meta">
          <div><strong>Role:</strong> {role}</div>
          <div><strong>Value:</strong> {value}</div>
          <div><strong>Status:</strong> {status}</div>
        </div>
      </div>
    </article>
  );
}