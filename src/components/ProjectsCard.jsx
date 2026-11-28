export default function ProjectCard({ client, name, year, role }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{client}{year && ` · ${year}`}</p>
      <p>Role: {role}</p>
    </div>
  );
}