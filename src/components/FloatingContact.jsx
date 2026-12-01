import { useState } from "react";
import { FaCommentDots, FaTimes, FaPhoneAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import "../style/FloatingContact.css";

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="floating-contact-wrapper">
      {/* The Expanded Menu Options */}
      <div className={`floating-menu ${isOpen ? "open" : ""}`}>
        <a href="mailto:Cisarkinvestltd@gmail.com" className="float-option email" aria-label="Email Us">
          <FaEnvelope />
          <span className="tooltip">Email Us</span>
        </a>
        <a href="https://wa.me/254738957072" target="_blank" rel="noreferrer" className="float-option whatsapp" aria-label="WhatsApp Us">
          <FaWhatsapp />
          <span className="tooltip">WhatsApp</span>
        </a>
        <a href="tel:+254738957072" className="float-option phone" aria-label="Call Us">
          <FaPhoneAlt />
          <span className="tooltip">Call Us</span>
        </a>
      </div>

      {/* The Main Toggle Button */}
      <button className={`floating-btn ${isOpen ? "active" : ""}`} onClick={toggleMenu} aria-label="Contact Menu">
        {isOpen ? <FaTimes /> : <FaCommentDots />}
      </button>
    </div>
  );
}