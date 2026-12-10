
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Palette, Globe2, HandHeart } from "lucide-react";
import "./ArtsCrafts.css";

import artPainting from "../assets/art-painting.jpg";
import artPortrait from "../assets/art-portrait.jpg";
import artAbstract from "../assets/art-abstract.jpg";
import artArtist from "../assets/art-artist.jpg";
import crafts from "../assets/crafts.jpg";

const collections = [
  {
    number: "01",
    title: "Original African Paintings",
    category: "ORIGINAL ARTWORK",
    description:
      "Connecting buyers with original paintings that express African stories, perspectives, people and places.",
    image: artPainting,
    featured: true,
  },
  {
    number: "02",
    title: "African Portraiture",
    category: "FIGURATIVE ART",
    description:
      "Distinctive portrait works celebrating identity, character, culture and contemporary African life.",
    image: artPortrait,
  },
  {
    number: "03",
    title: "Contemporary African Art",
    category: "CONTEMPORARY EXPRESSION",
    description:
      "Modern artistic interpretations, expressive compositions and original creative perspectives.",
    image: artAbstract,
  },
  {
    number: "04",
    title: "Artists & Studio Works",
    category: "ARTIST CONNECTIONS",
    description:
      "Facilitating commercial introductions between interested buyers, artists and art suppliers.",
    image: artArtist,
  },
  {
    number: "05",
    title: "Traditional Paintings",
    category: "CULTURAL ART",
    description:
      "Artwork informed by traditional themes, heritage, local stories and distinctive artistic practices.",
    image: artPainting,
  },
  {
    number: "06",
    title: "Sculpture & Handcrafted Art",
    category: "SELECTED CRAFT",
    description:
      "Selected sculptural works and handcrafted objects that complement the wider African art collection.",
    image: crafts,
  },
];

const principles = [
  {
    number: "01",
    title: "Authenticity & provenance",
    description:
      "Clear descriptions, artist attribution and provenance information wherever available.",
  },
  {
    number: "02",
    title: "Respect for creative work",
    description:
      "Thoughtful representation of artists, cultural context and the stories behind each work.",
  },
  {
    number: "03",
    title: "International market access",
    description:
      "Commercial introductions that help connect artists and suppliers with interested buyers.",
  },
];

export default function ArtsCrafts() {
  useEffect(() => {
    document.title =
      "African Art & Original Paintings | TerraLink Sourcing & Trade Ltd";

    const description =
      "Explore African original paintings, contemporary artwork, portraiture and selected handcrafted art through TerraLink Sourcing & Trade Ltd.";

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = description;
  }, []);

  return (
    <main className="tl-arts-page">
      {/* HERO */}
      <section className="arts-hero">
        <img
          className="arts-hero-image"
          src={artPainting}
          alt="African original painting"
          fetchPriority="high"
        />

        <div className="arts-hero-overlay" />
        <div className="arts-hero-grain" />

        <div className="arts-hero-content">
          <div className="arts-eyebrow">
            <span className="arts-eyebrow-line" />
            TERRALINK / DIVISION 02
          </div>

          <h1>
            African art.
            <br />
            <em>Distinctive expression.</em>
          </h1>

          <p>
            Connecting original African paintings, contemporary artwork and
            selected craftsmanship with international commercial markets.
          </p>

          <div className="arts-hero-actions">
            <Link to="/contact" className="arts-button">
              Discuss an art enquiry
              <ArrowUpRight size={16} />
            </Link>

            <a href="#arts-collection" className="arts-text-link">
              Explore the collection
              <span>↓</span>
            </a>
          </div>

          <div className="arts-hero-bottom">
            <span>ORIGINAL ARTWORK</span>
            <i />
            <span>AFRICAN CREATIVITY</span>
            <i />
            <span>GLOBAL CONNECTIONS</span>
          </div>
        </div>

        <span className="arts-hero-side">ART · CULTURE · CREATIVITY</span>
      </section>

      {/* INTRODUCTION */}
      <section className="arts-intro" id="arts-intro">
        <div className="arts-section-line">
          <span>01 / AFRICAN ART & CRAFTS</span>
          <span>AFRICA — INTERNATIONAL MARKETS</span>
        </div>

        <div className="arts-intro-grid">
          <div className="arts-intro-heading">
            <span className="arts-section-kicker">THE CREATIVE DIVISION</span>
            <h2>
              More than
              <br />
              <em>a work of art.</em>
            </h2>
          </div>

          <div className="arts-intro-copy">
            <p className="arts-lead">
              Every piece carries a perspective. Every artist has a story.
            </p>

            <p>
              TerraLink's arts division focuses on facilitating connections
              between African artists, art suppliers and international
              commercial buyers. Our interest centres on original paintings,
              contemporary African artwork and selected forms of
              craftsmanship.
            </p>

            <p>
              We support introductions and preliminary commercial
              communication, helping interested parties explore opportunities
              while recognising the importance of authenticity, attribution
              and cultural context.
            </p>

            <Link to="/about" className="arts-inline-link">
              Discover our approach
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section className="arts-collection" id="arts-collection">
        <div className="arts-collection-heading">
          <div>
            <span className="arts-section-kicker">SELECTED ART CATEGORIES</span>
            <h2>
              African creativity.
              <br />
              <em>Presented to the world.</em>
            </h2>
          </div>

          <p>
            Our primary interest is original African artwork, supported by
            selected sculpture and handcrafted art categories.
          </p>
        </div>

        <div className="arts-gallery">
          {collections.map((item) => (
            <article
              className={`arts-gallery-item ${
                item.featured ? "arts-gallery-featured" : ""
              }`}
              key={item.number}
            >
              <div className="arts-gallery-image">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <span className="arts-gallery-number">{item.number}</span>
                <span className="arts-gallery-category">{item.category}</span>

                <Link
                  to="/contact"
                  className="arts-gallery-open"
                  aria-label={`Enquire about ${item.title}`}
                >
                  <ArrowUpRight size={19} />
                </Link>
              </div>

              <div className="arts-gallery-info">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <Link
                  to="/contact"
                  className="arts-gallery-link"
                  aria-label={`Make an enquiry about ${item.title}`}
                >
                  Enquire
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="arts-disclaimer">
          <span>NOTE</span>
          <p>
            Images are illustrative representations of the categories
            presented. They do not establish confirmed inventory, artist
            relationships, ownership, authenticity or provenance.
          </p>
        </div>
      </section>

      {/* ARTIST AND BUYER CONNECTION */}
      <section className="arts-connection">
        <div className="arts-connection-image">
          <img
            src={artArtist}
            alt="Artist working on an original artwork"
            loading="lazy"
          />

          <div className="arts-connection-image-caption">
            <span>CREATIVITY / CRAFT / COMMERCE</span>
            <strong>Connecting the people behind the work.</strong>
          </div>
        </div>

        <div className="arts-connection-content">
          <span className="arts-section-kicker">A MARKET CONNECTION</span>

          <h2>
            From African
            <br />
            <em>artists to buyers.</em>
          </h2>

          <p className="arts-connection-lead">
            Building commercial connections around original creative work.
          </p>

          <p>
            TerraLink provides a point of contact for buyers seeking African
            artwork and for artists or suppliers interested in reaching
            commercial markets beyond their immediate networks.
          </p>

          <div className="arts-audience-list">
            <div>
              <span>01</span>
              <p>International art buyers and collectors</p>
            </div>
            <div>
              <span>02</span>
              <p>African artists and independent creators</p>
            </div>
            <div>
              <span>03</span>
              <p>Art suppliers and commercial representatives</p>
            </div>
            <div>
              <span>04</span>
              <p>Interior, hospitality and design buyers</p>
            </div>
          </div>

          <Link to="/contact" className="arts-dark-link">
            Start an introduction
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="arts-values">
        <div className="arts-values-heading">
          <span className="arts-section-kicker">OUR PERSPECTIVE</span>
          <h2>
            The value goes
            <br />
            <em>beyond the canvas.</em>
          </h2>
          <p>
            A responsible approach to art trade recognises the creative work,
            its context and the people connected to it.
          </p>
        </div>

        <div className="arts-values-list">
          {principles.map((item) => (
            <div className="arts-value-row" key={item.number}>
              <span className="arts-value-number">{item.number}</span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <ArrowUpRight size={19} />
            </div>
          ))}
        </div>
      </section>

      {/* SECONDARY CRAFT FEATURE */}
      <section className="arts-craft-feature">
        <div className="arts-craft-image">
          <img
            src={crafts}
            alt="Selected African handcrafted artwork"
            loading="lazy"
          />
        </div>

        <div className="arts-craft-content">
          <span className="arts-section-kicker">BEYOND PAINTINGS</span>
          <h2>
            Selected craft.
            <br />
            <em>Distinctive character.</em>
          </h2>

          <p>
            Alongside our focus on original paintings and contemporary
            artwork, TerraLink also considers selected sculptures and
            handcrafted objects with distinctive artistic or decorative
            value.
          </p>

          <p>
            These categories complement the wider division and are explored
            according to buyer interest, product information and the
            commercial requirements of each enquiry.
          </p>

          <Link to="/contact" className="arts-inline-link">
            Enquire about selected craft
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* PROCESS */}
      <section className="arts-process">
        <div className="arts-process-heading">
          <span className="arts-section-kicker">HOW WE FACILITATE</span>
          <h2>
            A considered
            <br />
            <em>route to connection.</em>
          </h2>
        </div>

        <div className="arts-process-grid">
          <div className="arts-process-step">
            <span>01</span>
            <Palette size={22} />
            <h3>Share your interest</h3>
            <p>
              Tell us the artwork, category or creative opportunity you are
              interested in.
            </p>
          </div>

          <div className="arts-process-step">
            <span>02</span>
            <Globe2 size={22} />
            <h3>Review the enquiry</h3>
            <p>
              We review the request and consider relevant sourcing or
              introduction possibilities.
            </p>
          </div>

          <div className="arts-process-step">
            <span>03</span>
            <HandHeart size={22} />
            <h3>Facilitate contact</h3>
            <p>
              Where appropriate, we help coordinate communication between
              interested parties.
            </p>
          </div>

          <div className="arts-process-step">
            <span>04</span>
            <ArrowUpRight size={22} />
            <h3>Explore next steps</h3>
            <p>
              Buyers and suppliers can discuss product details, terms,
              verification and any further requirements directly.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="arts-cta">
        <div className="arts-cta-inner">
          <div>
            <span className="arts-eyebrow">
              AFRICAN ART / INTERNATIONAL CONNECTIONS
            </span>

            <h2>
              Let the work
              <br />
              <em>reach new markets.</em>
            </h2>

            <p>
              Whether you are looking to source African artwork or represent
              original creative work, start a conversation with TerraLink.
            </p>

            <Link to="/contact" className="arts-button">
              Connect with TerraLink
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="arts-cta-mark">
            <Palette size={58} strokeWidth={1} />
            <span>AFRICAN ART</span>
            <small>GLOBAL CONNECTIONS</small>
          </div>
        </div>
      </section>

      {/* TRANSPARENCY */}
      <section className="arts-page-disclaimer">
        <span>TRADE FACILITATION</span>
        <p>
          TerraLink Sourcing & Trade Ltd operates as a sourcing and trade
          facilitation intermediary. Product availability, artist
          representation, authenticity, provenance, ownership, pricing and
          transaction terms are subject to independent confirmation by the
          relevant parties. TerraLink does not claim ownership of the
          artworks or inventory displayed.
        </p>
      </section>
    </main>
  );
}
