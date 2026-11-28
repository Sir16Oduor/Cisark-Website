import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectsCard";

export default function Projects() {
  return (
    <div>
      <h1>Projects</h1>
      {projects.map((p) => (
        <ProjectCard key={p.id} client={p.client} name={p.name} year={p.year} role={p.role} />
      ))}
    </div>
  );
}