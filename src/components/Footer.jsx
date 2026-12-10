
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

import logo from "../assets/logo.png";
import "./Footer.css";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About TerraLink", href: "#about" },
  { label: "Our Divisions", href: "#divisions" },
  { label: "Our Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const divisionLinks = [
  { label: "Gold Sourcing", href: "/gold" },
  { label: "African Art & Paintings", href: "/arts-crafts" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="tl-footer">
      <div className="tl-footer-top-line" />

      <div className="tl-footer-main">

        {/* BRAND */}
        <div className="tl-footer-brand-column">
          <Link to="/" className="tl-footer-brand" aria-label="TerraLink home">
            <img
              src={logo}
              alt="TerraLink Sourcing and Trade Ltd"
              className="tl-footer-logo"
            />
          </Link>

          <p className="tl-footer-tagline">
            African Gold.
            <br />
            <span>Exceptional Art.</span>
          </p>

          <p className="tl-footer-description">
            Connecting international buyers with African gold suppliers
            and distinctive African artwork through professional sourcing
            and trade facilitation.
          </p>

          <div className="tl-footer-brand-note">
            <span className="tl-footer-status-dot" />
            <span>Africa-focused. Internationally connected.</span>
          </div>
        </div>

        {/* EXPLORE */}
        <div className="tl-footer-column">
          <h3>Explore</h3>

          <ul>
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>
                  <span>{link.label}</span>
                  <ArrowUpRight size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* DIVISIONS */}
        <div className="tl-footer-column">
          <h3>Our Divisions</h3>

          <ul>
            {divisionLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.href}>
                  <span>{link.label}</span>
                  <ArrowUpRight size={14} />
                </Link>
              </li>
            ))}
          </ul>

          <div className="tl-footer-focus">
            <span className="tl-footer-focus-label">
              Primary trade focus
            </span>

            <strong>Gold Sourcing</strong>

            <span className="tl-footer-focus-secondary">
              African Art &amp; Paintings
            </span>
          </div>
        </div>

        {/* CONTACT */}
        <div className="tl-footer-column tl-footer-contact">
          <h3>Head Office</h3>

          <div className="tl-footer-contact-item">
            <span className="tl-footer-contact-icon">
              <MapPin size={17} />
            </span>

            <p>
              Plot 10 Mackenzie Vale Road,
              <br />
              Kololo, Kampala,
              <br />
              Uganda.
            </p>
          </div>

          <div className="tl-footer-contact-item">
            <span className="tl-footer-contact-icon">
              <Mail size={17} />
            </span>

            <a href="mailto:info@terralinksourcing.com">
              info@terralinksourcing.com
            </a>
          </div>

          <a
            href="mailto:info@terralinksourcing.com?subject=Trade%20Enquiry%20-%20TerraLink"
            className="tl-footer-contact-cta"
          >
            Start a conversation
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>

      {/* FOOTER BOTTOM */}
      <div className="tl-footer-bottom">
        <p>
          © {currentYear} TerraLink Sourcing &amp; Trade Ltd.
          <span> All rights reserved.</span>
        </p>

        <p className="tl-footer-legal">
          Sourcing &amp; Trade Facilitation
        </p>

        <a href="#home" className="tl-footer-back-top">
          Back to top
          <span>↑</span>
        </a>
      </div>

      {/* TRANSPARENCY NOTE */}
      <div className="tl-footer-disclaimer">
        TerraLink Sourcing &amp; Trade Ltd operates as a sourcing and
        trade facilitation intermediary. Product availability, origin,
        authenticity, quality, documentation and transaction terms are
        subject to independent verification and applicable requirements.
      </div>
    </footer>
  );
}
