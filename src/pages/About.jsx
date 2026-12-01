import { Link } from "react-router-dom";
import { company } from "../data/Company";
import { team } from "../data/team";
import { credentials } from "../data/credentials";

import PersonCard from "../components/PersonalCard";
import CredentialCard from "../components/CredentialCard";

import "../style/About.css";

export default function About() {
  return (
    <main className="about-page">

      {/* Company Introduction */}
      <section className="about-intro">
        <div className="about-container about-intro-grid">

          <div className="about-intro-content">
            <p className="about-eyebrow">ABOUT CISARK</p>

            <h1>
              Building Confidence Through <span>Excellence</span>
            </h1>

            <p>
              {company.name} is a professional construction consultancy and
              engineering firm with over nine years of experience. Incorporated
              in April 2016, the company is owned by three full-time directors.
            </p>

            <p>
              We are committed to delivering professional services that
              support successful project planning, implementation and
              management.
            </p>

            <Link
              to="/contact"
              className="btn-primary"
              style={{
                marginTop: "1.5rem",
                display: "inline-block",
                background: "var(--clear-sky)",
                color: "var(--deep-navy)",
                padding: "12px 24px",
                borderRadius: "4px",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Work With Us
            </Link>
          </div>

          <div className="about-intro-image">
            {/* Image lives in public/images, so the path starts with "/" and
                the extension must match the real file: .jpeg */}
            <img
              src="/images/about-construction.jpeg"
              alt="Construction and engineering project"
            />
          </div>

        </div>
      </section>


      {/* Vision */}
      <section className="about-vision">
        <div className="about-container">
          <div className="about-vision-content">
            <p className="about-eyebrow">OUR VISION</p>

            <h2>Shaping the Future Through Sustainable Infrastructure</h2>

            <p>
              To shape resilient and sustainable infrastructure that supports
              economic growth and community development.
            </p>
          </div>
        </div>
      </section>


      {/* Directors */}
      <section className="about-directors">
        <div className="about-container">

          <div className="about-section-heading">
            <p className="about-eyebrow">OUR LEADERSHIP</p>
            <h2>Meet Our Directors</h2>
            <p>
              Our leadership team brings experience and professional
              commitment to the delivery of our projects.
            </p>
          </div>

          <div className="about-directors-grid">
            {team.map((member) => (
              <PersonCard
                key={member.id}
                name={member.name}
                title={member.title}
                bio={member.bio}
              />
            ))}
          </div>

        </div>
      </section>


      {/* Credentials and Compliance */}
      <section className="about-credentials">
        <div className="about-container">

          <div className="about-credentials-intro">
            <div>
              <p className="about-eyebrow">OUR CREDENTIALS</p>
              <h2>Credentials &amp; Compliance</h2>
            </div>

            <p>
              Cisark Investments Ltd is registered under the Companies Act,
              2015, is fully tax compliant, and is registered with the National
              Construction Authority. Compliance documents are available for
              inspection on request.
            </p>
          </div>

          <div className="about-credentials-grid">
            {credentials.map((credential) => (
              <CredentialCard
                key={credential.id}
                name={credential.name}
                authority={credential.authority}
                detail={credential.detail}
              />
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}