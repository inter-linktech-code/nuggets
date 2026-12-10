
import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Handshake,
  ShieldCheck,
  Target,
} from "lucide-react";

import "./About.css";

import goldBars from "../assets/gold-bars.jpg";
import goldDore from "../assets/gold-dore.jpg";
import artPainting from "../assets/art-painting.jpg";
import artPortrait from "../assets/art-portrait.jpg";
import artAbstract from "../assets/art-abstract.jpg";
import artArtist from "../assets/art-artist.jpg";

const principles = [
  {
    number: "01",
    icon: Handshake,
    title: "Professional engagement",
    text: "We value clear communication, structured introductions and professional engagement between commercial parties.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Responsible trade",
    text: "We recognise the importance of appropriate sourcing considerations, documentation, transparency and due diligence.",
  },
  {
    number: "03",
    icon: Globe2,
    title: "International perspective",
    text: "We connect African commercial opportunities with buyers and markets beyond the continent.",
  },
  {
    number: "04",
    icon: Target,
    title: "Long-term relationships",
    text: "We believe sustainable business is built through trust, consistency and productive commercial relationships.",
  },
];

const approach = [
  {
    number: "01",
    title: "Understand the requirement",
    text: "We begin by understanding the buyer's needs, product interests, specifications and commercial expectations.",
  },
  {
    number: "02",
    title: "Identify potential connections",
    text: "We work to identify relevant suppliers, producers, artists or commercial contacts for the stated requirement.",
  },
  {
    number: "03",
    title: "Facilitate communication",
    text: "We support introductions and the exchange of preliminary product, sourcing and commercial information.",
  },
  {
    number: "04",
    title: "Coordinate engagement",
    text: "Where appropriate, we assist with communication and coordination as the parties explore the next steps.",
  },
];

export default function About() {
  useEffect(() => {
    document.title = "About TerraLink | African Sourcing & International Trade";

    const description =
      "Discover TerraLink Sourcing & Trade Ltd, an Africa-focused trade facilitation company with eight years of industry experience connecting African opportunities with international markets.";

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = description;
  }, []);

  return (
    <main className="tl-about-page">
      {/* HERO */}
      <section className="about-hero">
        <img
          className="about-hero-image"
          src={goldBars}
          alt="Gold bullion representing African gold sourcing and trade"
        />

        <div className="about-hero-overlay" />

        <div className="about-hero-content">
          <span className="about-eyebrow">
            THE COMPANY <i /> TERRALINK SOURCING & TRADE
          </span>

          <h1>
            Africa-focused.
            <br />
            <em>Internationally connected.</em>
          </h1>

          <p>
            Connecting African gold, exceptional artwork and commercial
            opportunities with international markets through professional
            trade facilitation.
          </p>

          <div className="about-hero-actions">
            <Link to="/contact" className="about-primary-button">
              Work with us <ArrowUpRight size={17} />
            </Link>

            <Link to="/gold" className="about-text-button">
              Explore our divisions <ArrowDownRight size={17} />
            </Link>
          </div>
        </div>

        <div className="about-hero-caption">
          <span>KAMPALA</span>
          <span className="about-caption-line" />
          <span>UGANDA</span>
        </div>

        <div className="about-hero-index">01 — ABOUT TERRALINK</div>
      </section>

      {/* EXPERIENCE AND POSITIONING */}
      <section className="about-intro">
        <div className="about-intro-top">
          <span>01 / WHO WE ARE</span>
          <span>OUR EXPERIENCE & POSITIONING</span>
        </div>

        <div className="about-intro-grid">
          <div className="about-intro-heading">
            <span className="about-eyebrow dark">OUR EXPERIENCE</span>

            <h2>
              Eight years of
              <br />
              <em>industry experience.</em>
            </h2>

            <div className="about-experience-mark">
              <strong>08</strong>
              <span>
                YEARS OF
                <br />
                INDUSTRY EXPERIENCE
              </span>
            </div>
          </div>

          <div className="about-intro-copy">
            <p className="about-lead">
              Bringing African opportunity and international demand into
              meaningful commercial conversation.
            </p>

            <p>
              TerraLink Sourcing & Trade Ltd is an Africa-focused trade
              facilitation company built around connecting buyers, suppliers
              and commercial partners across selected African product
              categories.
            </p>

            <p>
              Our experience in the sourcing and trade environment informs
              how we approach commercial introductions, preliminary
              coordination, product enquiries and communication between
              interested parties.
            </p>

            <p>
              Our primary focus is African gold, followed by original African
              paintings and contemporary artwork. We also consider selected
              gemstones and other relevant African products.
            </p>

            <p className="about-intro-note">
              Our role is to facilitate commercial connections. Product
              ownership, availability, origin, quality and transaction terms
              remain subject to appropriate verification and agreement
              between the relevant parties.
            </p>
          </div>
        </div>
      </section>

      {/* DIVISIONS */}
      <section className="about-divisions">
        <div className="about-section-heading">
          <div>
            <span className="about-eyebrow">OUR BUSINESS FOCUS</span>
            <h2>
              Two divisions.
              <br />
              <em>One international outlook.</em>
            </h2>
          </div>

          <p>
            Our work is centred on two distinctive areas of African
            commercial opportunity, with gold as our principal focus and
            African art as our second division.
          </p>
        </div>

        <div className="about-division-grid">
          <Link to="/gold" className="about-division-card gold-division">
            <img
              src={goldDore}
              alt="Gold doré representing African gold sourcing"
              loading="lazy"
            />

            <div className="about-division-shade" />

            <div className="about-division-top">
              <span>DIVISION 01</span>
              <span>PRIMARY FOCUS</span>
            </div>

            <div className="about-division-info">
              <span className="about-division-label">
                AFRICAN GOLD
              </span>

              <h3>Gold & Precious Metals</h3>

              <p>
                Gold doré · Bullion · Alluvial gold
              </p>

              <strong>
                Explore gold <ArrowUpRight size={17} />
              </strong>
            </div>
          </Link>

          <Link
            to="/arts-crafts"
            className="about-division-card art-division"
          >
            <img
              src={artPainting}
              alt="Original African artwork and painting"
              loading="lazy"
            />

            <div className="about-division-shade" />

            <div className="about-division-top">
              <span>DIVISION 02</span>
              <span>ART & CULTURE</span>
            </div>

            <div className="about-division-info">
              <span className="about-division-label">
                AFRICAN CREATIVITY
              </span>

              <h3>African Art & Paintings</h3>

              <p>
                Original paintings · Contemporary art · Traditional artwork
              </p>

              <strong>
                Explore artwork <ArrowUpRight size={17} />
              </strong>
            </div>
          </Link>
        </div>

        <div className="about-secondary-focus">
          <span>ADDITIONAL AREAS OF INTEREST</span>
          <p>
            Selected gemstones, sculptures, handcrafted pieces and other
            African commodities may also be considered according to
            commercial requirements.
          </p>
        </div>
      </section>

      {/* ART IMAGE STRIP */}
      <section className="about-art-section">
        <div className="about-art-heading">
          <span className="about-eyebrow dark">
            BEYOND COMMODITIES
          </span>

          <h2>
            African art.
            <br />
            <em>Distinctive expression.</em>
          </h2>

          <p>
            We recognise the value of African creativity and the diverse
            artistic expressions found across the continent. Our art focus
            includes original paintings, contemporary works and traditional
            artistic expression.
          </p>

          <Link to="/arts-crafts" className="about-dark-link">
            Discover our art division <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="about-art-gallery">
          <div className="about-art-image art-image-main">
            <img
              src={artPainting}
              alt="African painting"
              loading="lazy"
            />
          </div>

          <div className="about-art-image art-image-top">
            <img
              src={artPortrait}
              alt="African portrait artwork"
              loading="lazy"
            />
          </div>

          <div className="about-art-image art-image-bottom">
            <img
              src={artAbstract}
              alt="Contemporary abstract African artwork"
              loading="lazy"
            />
          </div>

          <div className="about-art-caption">
            <img
              src={artArtist}
              alt="Artist working on an artwork"
              loading="lazy"
            />
            <span>ARTISTRY · CULTURE · EXPRESSION</span>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="about-principles">
        <div className="about-principles-heading">
          <span className="about-eyebrow dark">
            HOW WE APPROACH OUR WORK
          </span>

          <h2>
            Built around
            <br />
            <em>the right principles.</em>
          </h2>

          <p>
            Strong commercial relationships require clarity, responsibility
            and an understanding of the people and markets involved.
          </p>
        </div>

        <div className="about-principles-list">
          {principles.map((item) => {
            const Icon = item.icon;

            return (
              <article key={item.number}>
                <span className="about-principle-number">
                  {item.number}
                </span>

                <div className="about-principle-icon">
                  <Icon size={21} strokeWidth={1.4} />
                </div>

                <div className="about-principle-content">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>

                <ArrowUpRight
                  className="about-principle-arrow"
                  size={20}
                />
              </article>
            );
          })}
        </div>
      </section>

      {/* COMMERCIAL APPROACH */}
      <section className="about-approach">
        <div className="about-approach-heading">
          <span className="about-eyebrow">
            OUR COMMERCIAL APPROACH
          </span>

          <h2>
            From introduction
            <br />
            <em>to opportunity.</em>
          </h2>

          <p>
            We aim to make commercial engagement more structured by helping
            relevant parties connect, exchange preliminary information and
            coordinate discussions around their requirements.
          </p>

          <Link to="/contact" className="about-primary-button">
            Start a conversation <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="about-approach-list">
          {approach.map((item) => (
            <article key={item.number}>
              <span>{item.number}</span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>

              <ArrowUpRight size={18} />
            </article>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="about-final-cta">
        <div className="about-final-cta-inner">
          <span className="about-eyebrow">
            YOUR NEXT COMMERCIAL CONNECTION
          </span>

          <h2>
            Let's connect
            <br />
            <em>opportunity.</em>
          </h2>

          <p>
            Whether you are an international buyer, African supplier,
            producer or artist, we welcome professional enquiries and
            relevant commercial discussions.
          </p>

          <Link to="/contact" className="about-final-button">
            Contact TerraLink <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="about-final-decoration">T</div>
      </section>
    </main>
  );
}
