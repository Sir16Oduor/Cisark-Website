import React, { useState } from "react";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa"; 
import "../style/Contact.css"; 

export default function Contact() {
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus("Sending...");

    // Grab the values from the form using the 'name' attribute
    const formData = {
      user_name: e.target.user_name.value,
      user_email: e.target.user_email.value,
      user_phone: e.target.user_phone.value,
      message: e.target.message.value,
    };

    try {
      // Send to our Vercel Serverless Function
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("Message sent successfully! We will get back to you soon.");
        e.target.reset(); // Clear the form
      } else {
        setStatus("Failed to send message. Please try again.");
      }
    } catch (error) {
      setStatus("Failed to send message. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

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
          
          <form className="contact-form" onSubmit={sendEmail}>
            <div className="form-group">
              <label>Full Name</label>
              {/* IMPORTANT: We added name="user_name" here */}
              <input type="text" name="user_name" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="user_email" placeholder="john@example.com" required />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" name="user_phone" placeholder="+254 700 000 000" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea name="message" rows="4" placeholder="Tell us about your project..." required></textarea>
            </div>
            
            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? "Sending..." : "Send Message"}
            </button>
          </form>
          
          {/* Status Message */}
          {status && (
            <p style={{ 
              marginTop: "1rem", 
              fontWeight: "bold", 
              color: status.includes("success") ? "#25D366" : "#EA4335" 
            }}>
              {status}
            </p>
          )}
        </div>

      </div>
    </main>
  );
}