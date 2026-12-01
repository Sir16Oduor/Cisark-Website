import React from "react";
// Added FaTiktok to the imports
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa"; 
import "../style/Contact.css"; 

export default function Contact() {
  return (
    <main className="contact-page">
      <div className="contact-container">
        
        {/* Left Side: Contact Info */}
        <div className="contact-info">
          <span className="contact-eyebrow">GET IN TOUCH</span>
          <h1>Let's Build Something Great Together.</h1>
          <p>
            Whether you're planning a new development, need project management 
            support, or just want to discuss a concept, our team is ready to help.
          </p>

          <div className="info-blocks">
            <div className="info-block">
              <h4>Visit Us</h4>
              <p>P.O Box 62749-00200<br/>Nairobi, Kenya</p>
            </div>
            
            <div className="info-block">
              <h4>Call Us</h4>
              <p>
                <a href="tel:+254738957072">+254 738 957 072</a><br/>
                <a href="tel:+254714379392">+254 714 379 392</a>
              </p>
            </div>

            <div className="info-block">
              <h4>Email Us</h4>
              <p>
                <a href="mailto:info@cisark.co.ke">info@cisark.co.ke</a><br/>
                <a href="mailto:Cisarkinvestltd@gmail.com">Cisarkinvestltd@gmail.com</a>
              </p>
            </div>

            {/* Social Media Icons */}
            <div className="info-block social-links-block">
              <h4>Follow Us</h4>
              <div className="social-icons">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon">
                  <FaFacebookF />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon">
                  <FaLinkedinIn />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon">
                  <FaInstagram />
                </a>
                <a href="https://wa.me/254738957072" target="_blank" rel="noreferrer" className="social-icon whatsapp">
                  <FaWhatsapp />
                </a>
                {/* Added TikTok Icon */}
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="social-icon tiktok">
                  <FaTiktok />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="contact-form-container">
          <h2>Request a Quote</h2>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="john@example.com" required />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" placeholder="+254 700 000 000" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows="4" placeholder="Tell us about your project..." required></textarea>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>

      </div>
    </main>
  );
}