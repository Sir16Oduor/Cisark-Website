import React from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
// Make sure this matches your actual component file name! (ProjectCard or ProjectsCard)
import ProjectCard from "../components/ProjectsCard"; 
import "../style/Projects.css"; 

export default function Projects() {
  return (
    <main className="projects-page">
      
      {/* Page Header */}
      <section className="projects-section">
        <div className="projects-container">
          <div className="projects-header">
            <span className="projects-eyebrow">OUR PORTFOLIO</span>
            <h1>Featured Projects</h1>
            <p>
              Delivering excellence across residential, commercial, institutional, 
              and public infrastructure projects throughout East Africa.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                client={project.client}
                role={project.role}
                value={project.value}
                description={project.description}
                image={project.image}
                status={project.status}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="projects-cta">
        <div className="projects-container">
          <h2>Have a project in mind?</h2>
          <p>Let's discuss how CISARK can bring your vision to life.</p>
          <Link to="/contact" className="cta-btn">
            Start a Conversation
          </Link>
        </div>
      </section>

    </main>
  );
}