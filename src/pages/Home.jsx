import { Link } from "react-router-dom";
import { company } from "../data/Company";
import { services } from "../data/Services";
import { clients } from "../data/clients";
import ServiceCard from "../components/ServicesCard";

export default function Home() {
  const featuredServices = services.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section>
        <h1>{company.name}</h1>
        <p>
          {company.tagline}. Project management, supervision and design
          coordination across East Africa.
        </p>
        <p>
          <Link to="/projects">See our work</Link> ·{" "}
          <Link to="/contact">Contact us</Link>
        </p>
      </section>

      {/* Services */}
      <section>
        <h2>What we do</h2>
        {featuredServices.map((s) => (
          <ServiceCard key={s.id} title={s.title} description={s.description} />
        ))}
        <p><Link to="/services">View all services</Link></p>
      </section>

      {/* Trusted partners */}
      <section>
        <h2>Trusted by</h2>
        <ul>
          {clients.map((c) => (
            <li key={c.id}>{c.name}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}