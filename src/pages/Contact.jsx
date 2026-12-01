import { company } from "../data/Company";

export default function Contact() {
  return (
    <div>
      <h1>Contact Us</h1>
      <p>{company.address}</p>
      <p><a href={`tel:+${company.phoneRaw}`}>Call {company.phone}</a></p>
      <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
      <p>
        <a href={`https://wa.me/${company.phoneRaw}`} target="_blank" rel="noreferrer">
          Chat on WhatsApp
        </a>
      </p>
    </div>
  );
}