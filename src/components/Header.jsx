import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import services from "../data/Services"; // capital S to match the real file name

export default function Header() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu when Escape is pressed
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Any tap on a link inside the nav closes the menu
  const handleNavClick = (e) => {
    if (e.target.closest("a")) {
      setMenuOpen(false);
      setShowDropdown(false);
    }
  };

  return (
    <header className="site-header">
      <div className="logo">
        <Link to="/" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="Cisark Investments Ltd" />
        </Link>
      </div>

      <button
        className="menu-toggle"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="main-nav"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav
        id="main-nav"
        className={menuOpen ? "open" : ""}
        onClick={handleNavClick}
      >
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>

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
                <Link key={service.id} to="/services" className="dropdown-item">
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