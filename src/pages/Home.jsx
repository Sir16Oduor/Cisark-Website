import { Link } from "react-router-dom";
import { services } from "../data/Services";
import { clients } from "../data/clients";
import ServiceCard from "../components/ServicesCard";
import Hero from "../components/Hero";

export default function Home() {
  const featuredServices = services.slice(0, 3);

  return (
    <main className="home-page">

      {/* Hero Section */}
      <Hero />

      {/* What We Do */}
      <section className="home-section bg-light">
        <div className="container">

          <div className="section-header centered">
            <h2>What We Do</h2>
            <p>
              We provide professional construction and consultancy
              services, delivering quality and value in every project.
            </p>
          </div>

          <div className="services-grid">
            {featuredServices.map((s) => (
              <ServiceCard
                key={s.id}
                title={s.title}
                description={s.description}
                image={s.image}
              />
            ))}
          </div>

          <div className="view-all">
            <Link to="/services">
              View All Services →
            </Link>
          </div>

        </div>
      </section>

      {/* Trusted Partners (Scrolling Marquee) */}
      <section className="home-section">
        <div className="container">
          <div className="section-header centered">
            <h2>Trusted By</h2>
            <p>
              We are proud to have worked with organisations
              that trust our expertise and commitment to quality.
            </p>
          </div>
        </div>

        {/* The Marquee is outside the container so it stretches full width */}
        <div className="logo-marquee">
          <div className="logo-track">
            {/* First set of logos */}
            {clients.map((c) => (
              <div key={`original-${c.id}`} className="partner-logo">
                {c.logo ? <img src={c.logo} alt={c.name} /> : <span>{c.name}</span>}
              </div>
            ))}
            {/* Second set of logos (Duplicated for the seamless loop) */}
            {clients.map((c) => (
              <div key={`duplicate-${c.id}`} className="partner-logo">
                {c.logo ? <img src={c.logo} alt={c.name} /> : <span>{c.name}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}