import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import services from "../data/services"; // Import your services data

export default function Header() {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header className="site-header">
      <div className="logo">
        <Link to="/">
          <img src={logo} alt="Cisark Investments Ltd" />
        </Link>
      </div>
      
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        
        {/* Services Dropdown */}
        <div 
          className="nav-dropdown"
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          <NavLink to="/services" className="dropdown-toggle">
            Services ▾
          </NavLink>
          
          {showDropdown && (
            <div className="dropdown-menu">
              {services.map((service) => (
                <Link 
                  key={service.id} 
                  to="/services" 
                  className="dropdown-item"
                  onClick={() => setShowDropdown(false)} // Close menu on click
                >
                  {service.title}
                </Link>
              ))}
            </div>
          )}
        </div>

        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/contact" className="nav-cta">Request a Quote</NavLink>
      </nav>
    </header>
  );
}