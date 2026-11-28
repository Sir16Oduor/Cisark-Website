import { company } from "../data/Company";
import { team } from "../data/team";
import { credentials } from "../data/credentials";
import PersonCard from "../components/PersonalCard";
import CredentialCard from "../components/CredentialCard";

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

      <h2>Credentials &amp; Compliance</h2>
      <p>
        Cisark Investments Ltd is registered under the Companies Act, 2015, is
        fully tax compliant, and is registered with the National Construction
        Authority. Compliance documents are available for inspection on request.
      </p>
      {credentials.map((c) => (
        <CredentialCard
          key={c.id}
          name={c.name}
          authority={c.authority}
          detail={c.detail}
        />
      ))}
    </div>
  );
}