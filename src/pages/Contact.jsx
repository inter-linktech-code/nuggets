
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Globe2,
  Send,
  ShieldCheck,
} from "lucide-react";

import "./Contact.css";

import goldBars from "../assets/gold-bars.jpg";
import goldDore from "../assets/gold-dore.jpg";
import artPainting from "../assets/art-painting.jpg";

const EMAIL = "info@terralinksourcing.com";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    location: "",
    enquiryType: "Buyer enquiry",
    interest: "Gold & Precious Metals",
    message: "",
  });

  useEffect(() => {
    document.title = "Contact TerraLink | African Sourcing & Trade";

    const description =
      "Contact TerraLink Sourcing & Trade Ltd in Kampala, Uganda, for African gold sourcing enquiries, artwork enquiries, supplier introductions and commercial trade discussions.";

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = description;
  }, []);

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = `${form.enquiryType} | ${form.interest}`;

    const body = `
TERRALINK SOURCING & TRADE LTD
NEW COMMERCIAL ENQUIRY

CONTACT DETAILS
Name: ${form.name}
Email: ${form.email}
Company / Organisation: ${form.company || "Not provided"}
Country / Location: ${form.location || "Not provided"}

ENQUIRY DETAILS
Enquiry type: ${form.enquiryType}
Area of interest: ${form.interest}

MESSAGE
${form.message}

--------------------------------
Submitted through the TerraLink website contact form.
    `.trim();

    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  return (
    <main className="tl-contact-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="contact-hero">
        <img
          className="contact-hero-image"
          src={goldBars}
          alt="Gold bullion representing African gold sourcing and trade"
        />

        <div className="contact-hero-overlay" />

        <div className="contact-hero-content">
          <span className="contact-eyebrow">
            TERRALINK <i /> GET IN TOUCH
          </span>

          <h1>
            Let's start
            <br />
            <em>a conversation.</em>
          </h1>

          <p>
            Connecting international buyers, African suppliers and
            commercial partners begins with a conversation. Tell us
            what you are looking for.
          </p>

          <div className="contact-hero-actions">
            <a href="#contact-enquiry" className="contact-primary-button">
              Send an enquiry <ArrowUpRight size={17} />
            </a>

            <a href={`mailto:${EMAIL}`} className="contact-hero-email">
              <Mail size={16} /> {EMAIL}
            </a>
          </div>
        </div>

        <div className="contact-hero-caption">
          <span>KAMPALA</span>
          <span className="contact-caption-line" />
          <span>UGANDA</span>
        </div>

        <span className="contact-hero-index">
          01 — COMMERCIAL ENQUIRIES
        </span>
      </section>

      {/* =====================================================
          CONTACT INFORMATION + FORM
      ===================================================== */}

      <section className="contact-main" id="contact-enquiry">

        {/* LEFT INFORMATION */}
        <div className="contact-information">
          <span className="contact-eyebrow dark">
            LET'S CONNECT
          </span>

          <h2>
            Connect.
            <br />
            <em>Explore.</em>
          </h2>

          <p className="contact-information-intro">
            Whether you are an international buyer, African supplier,
            producer, artist or commercial partner, we welcome relevant
            professional enquiries.
          </p>

          {/* EMAIL */}
          <div className="contact-detail">
            <div className="contact-detail-icon">
              <Mail size={19} />
            </div>

            <div>
              <span>BUSINESS ENQUIRIES</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </div>

          {/* LOCATION */}
          <div className="contact-detail">
            <div className="contact-detail-icon">
              <MapPin size={19} />
            </div>

            <div>
              <span>HEAD OFFICE</span>
              <h3>Kampala, Uganda</h3>
              <p>
                Plot 10 Mackenzie Vale Road,
                <br />
                Kololo, Kampala, Uganda.
              </p>
            </div>
          </div>

          {/* INTERNATIONAL */}
          <div className="contact-detail">
            <div className="contact-detail-icon">
              <Globe2 size={19} />
            </div>

            <div>
              <span>OUR MARKET OUTLOOK</span>
              <h3>Africa to international markets</h3>
              <p>
                Connecting commercial opportunities across African
                markets with international interest.
              </p>
            </div>
          </div>

          {/* DIVISIONS */}
          <div className="contact-divisions">
            <span className="contact-section-label">
              OUR BUSINESS DIVISIONS
            </span>

            <Link to="/gold" className="contact-division-link">
              <img src={goldDore} alt="Gold doré" loading="lazy" />

              <div>
                <span>DIVISION 01</span>
                <strong>Gold & Precious Metals</strong>
              </div>

              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/arts-crafts"
              className="contact-division-link"
            >
              <img
                src={artPainting}
                alt="African artwork"
                loading="lazy"
              />

              <div>
                <span>DIVISION 02</span>
                <strong>African Art & Paintings</strong>
              </div>

              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="contact-form-panel">
          <div className="contact-form-heading">
            <div>
              <span className="contact-section-label">
                01 / ENQUIRY FORM
              </span>

              <h3>
                Tell us what
                <br />
                <em>you have in mind.</em>
              </h3>
            </div>

            <span className="contact-form-number">T.</span>
          </div>

          <p className="contact-form-intro">
            Share a few details about your enquiry. We will prepare
            an email with the information you provide.
          </p>

          <form onSubmit={handleSubmit} className="contact-form">

            <div className="contact-form-row">
              <label>
                FULL NAME <span>*</span>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={updateField}
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                />
              </label>

              <label>
                BUSINESS EMAIL <span>*</span>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="you@company.com"
                  autoComplete="email"
                  required
                />
              </label>
            </div>

            <div className="contact-form-row">
              <label>
                COMPANY / ORGANISATION

                <input
                  type="text"
                  name="company"
                  value={form.company}
                  onChange={updateField}
                  placeholder="Company name"
                  autoComplete="organization"
                />
              </label>

              <label>
                COUNTRY / LOCATION

                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={updateField}
                  placeholder="Country or city"
                  autoComplete="country-name"
                />
              </label>
            </div>

            <label>
              TYPE OF ENQUIRY <span>*</span>

              <select
                name="enquiryType"
                value={form.enquiryType}
                onChange={updateField}
                required
              >
                <option>Buyer enquiry</option>
                <option>Supplier enquiry</option>
                <option>Producer enquiry</option>
                <option>Artist enquiry</option>
                <option>Commercial partnership</option>
                <option>General business enquiry</option>
              </select>
            </label>

            <label>
              AREA OF INTEREST <span>*</span>

              <select
                name="interest"
                value={form.interest}
                onChange={updateField}
                required
              >
                <option>Gold & Precious Metals</option>
                <option>Gold Doré</option>
                <option>Gold Bullion</option>
                <option>Alluvial Gold</option>
                <option>Gemstones</option>
                <option>African Original Paintings</option>
                <option>Contemporary African Artwork</option>
                <option>Traditional African Artwork</option>
                <option>Other African Products</option>
                <option>General Commercial Enquiry</option>
              </select>
            </label>

            <label>
              YOUR MESSAGE <span>*</span>

              <textarea
                name="message"
                value={form.message}
                onChange={updateField}
                placeholder="Please describe your requirements, product specifications, quantities or the nature of your commercial enquiry..."
                rows={7}
                required
              />
            </label>

            <div className="contact-form-security">
              <ShieldCheck size={17} />

              <p>
                Please avoid sharing passwords, financial account
                credentials or confidential personal information.
                Product and supplier information remains subject to
                appropriate verification.
              </p>
            </div>

            <button type="submit" className="contact-submit">
              Prepare and send enquiry
              <Send size={17} />
            </button>

            <p className="contact-form-disclaimer">
              Selecting the button opens your default email application
              with your enquiry addressed to {EMAIL}. You must send
              the email from that application for it to reach us.
            </p>
          </form>
        </div>
      </section>

      {/* =====================================================
          CLOSING SECTION
      ===================================================== */}

      <section className="contact-bottom">
        <div className="contact-bottom-content">
          <span className="contact-eyebrow">
            TERRALINK SOURCING & TRADE LTD
          </span>

          <h2>
            Connecting Africa
            <br />
            <em>to the World.</em>
          </h2>

          <p>
            African gold. Exceptional art. International commercial
            connections.
          </p>

          <div className="contact-bottom-actions">
            <Link to="/gold" className="contact-bottom-link">
              Explore gold <ArrowUpRight size={16} />
            </Link>

            <Link to="/" className="contact-bottom-home">
              Return to homepage
            </Link>
          </div>
        </div>

        <div className="contact-bottom-decoration">T</div>
      </section>

    </main>
  );
}
