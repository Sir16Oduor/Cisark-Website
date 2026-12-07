import React from "react";
import { Link } from "react-router-dom";
// Import the social icons we used on the Contact page
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa";
import "../style/Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        
        {/* Column 1: Brand & About */}
        <div className="footer-col brand-col">
          <h3>CISARK<span>.</span></h3>
          <p>
            Professional construction consultancy and engineering services firm 
            delivering integrated solutions across the built environment.
          </p>
          <p className="footer-motto">Where excellence meets quality.</p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Our Services</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="footer-contact">
            <li>P.O Box 62749-00200, Nairobi</li>
            <li><a href="tel:+254738957072">+254 738 957 072</a></li>
            <li><a href="mailto:info@cisark.co.ke">info@cisark.co.ke</a></li>
          </ul>
          
          {/* Social Icons in Footer */}
          <div className="footer-socials">
            <a href="https://www.facebook.com/CisarkLtd" target="_blank" rel="noreferrer"><FaFacebookF /></a>
            <a href="https://www.linkedin.com/company/cisark-ltd" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
            <a href="https://www.instagram.com/CisarkLtd" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="https://wa.me/254738957072" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
            <a href="https://www.tiktok.com/@cisark_ltd?is_from_webapp=1&sender_device=pc" target="_blank" rel="noreferrer"><FaTiktok /></a>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} CISARK Investments Limited. All rights reserved.</p>
      </div>
    </footer>
  );
}