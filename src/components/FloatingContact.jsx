import React from "react";
import { FaPhoneAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import "../style/FloatingContact.css";

export default function FloatingContact() {
  return (
    <div className="floating-contact-wrapper">
      <a href="https://wa.me/254738957072" target="_blank" rel="noreferrer" className="float-option whatsapp" aria-label="WhatsApp Us">
        <FaWhatsapp />
        <span className="tooltip">WhatsApp</span>
      </a>
      
      <a href="tel:+254738957072" className="float-option phone" aria-label="Call Us">
        <FaPhoneAlt />
        <span className="tooltip">Call Us</span>
      </a>
      
      <a href="mailto:Cisarkinvestltd@gmail.com" className="float-option email" aria-label="Email Us">
        <FaEnvelope />
        <span className="tooltip">Email Us</span>
      </a>
    </div>
  );
}