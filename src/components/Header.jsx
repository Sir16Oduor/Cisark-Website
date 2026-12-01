import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Header() {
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
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/contact" className="nav-cta">Request a Quote</NavLink>
      </nav>
    </header>
  );
}