import { company } from "../data/Company";
import { team } from "../data/team";
import PersonCard from "../components/PersonalCard";

export default function About() {
  return (
    <div>
      <h1>About {company.name}</h1>
      <p>
        A professional construction consultancy and engineering firm with over
        nine years of experience, incorporated in April 2016 and owned by three
        full-time directors.
      </p>

      <h2>Vision</h2>
      <p>
        To shape resilient and sustainable infrastructure that supports
        economic growth and community development.
      </p>

      <h2>Our Directors</h2>
      {team.map((m) => (
        <PersonCard key={m.id} name={m.name} title={m.title} bio={m.bio} />
      ))}
    </div>
  );
}