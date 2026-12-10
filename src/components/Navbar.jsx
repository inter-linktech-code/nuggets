import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

// Adjust this path if your logo.png is stored in a different assets folder.
import logo from "../assets/logo.png";

const navigation = [
  { label: "Home", path: "/", end: true },
  { label: "Gold", path: "/gold" },
  { label: "Arts & Crafts", path: "/arts-crafts" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="tl-navbar">
      <div className="tl-navbar-inner">

        {/* BRAND */}
        <Link
          to="/"
          className="tl-brand"
          aria-label="TerraLink home"
          onClick={closeMenu}
        >
          <img
            src={logo}
            alt="TerraLink Sourcing & Trade Ltd"
            className="tl-brand-logo"
          />
        </Link>

        {/* NAVIGATION */}
        <nav
          className={`tl-nav-links ${menuOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `tl-nav-link ${isActive ? "active" : ""}`
              }
              onClick={closeMenu}
            >
              {item.label}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="tl-nav-mobile-cta"
            onClick={closeMenu}
          >
            Partner with us
            <ArrowUpRight size={16} />
          </Link>
        </nav>

        {/* DESKTOP CTA */}
        <Link to="/contact" className="tl-nav-cta">
          <span>Partner with us</span>
          <ArrowUpRight size={16} />
        </Link>

        {/* MOBILE MENU */}
        <button
          type="button"
          className="tl-menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

      </div>
    </header>
  );
}