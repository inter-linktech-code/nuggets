
import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileCheck2,
  Globe2,
  Handshake,
  Search,
  ShieldCheck,
  Scale,
  Gem,
  Mail,
} from "lucide-react";

import goldDore from "../assets/gold-dore.jpg";
import goldBars from "../assets/gold-bars.jpg";
import goldNuggets from "../assets/gold-nuggets.jpg";
import goldFlakes from "../assets/gold-flakes.jpg";
import stones from "../assets/stones.jpg";

import "./Gold.css";

const goldCategories = [
  {
    number: "01",
    name: "Gold Doré",
    subtitle: "Unrefined gold",
    description:
      "Trade enquiries involving gold doré, with commercial introductions and preliminary coordination between interested buyers and relevant suppliers.",
    image: goldDore,
    className: "gold-card-dore",
  },
  {
    number: "02",
    name: "Gold Bullion",
    subtitle: "Refined gold",
    description:
      "Connections for bullion-related sourcing requirements, subject to product specifications, independent verification and applicable transaction requirements.",
    image: goldBars,
    className: "gold-card-bullion",
  },
  {
    number: "03",
    name: "Alluvial Gold",
    subtitle: "Naturally occurring gold",
    description:
      "Facilitating preliminary engagement around alluvial gold enquiries, with attention to source information, documentation and responsible trade considerations.",
    image: goldNuggets,
    className: "gold-card-alluvial",
  },
  {
    number: "04",
    name: "Other Gold Forms",
    subtitle: "Selected gold materials",
    description:
      "Enquiries involving selected gold forms and materials can be considered according to buyer specifications and the information available for review.",
    image: goldFlakes,
    className: "gold-card-other",
  },
];

const buyerRequirements = [
  {
    number: "01",
    title: "Product specification",
    description:
      "Tell us whether your requirement concerns doré, bullion, alluvial gold or another gold form.",
  },
  {
    number: "02",
    title: "Quantity and frequency",
    description:
      "Indicate the quantity you are seeking and whether your requirement is a one-time or recurring enquiry.",
  },
  {
    number: "03",
    title: "Destination market",
    description:
      "Share the destination country and any relevant import, regulatory or receiving requirements.",
  },
  {
    number: "04",
    title: "Verification expectations",
    description:
      "Outline the assay, inspection, documentation and verification procedures required for your consideration.",
  },
];

const tradeSteps = [
  {
    number: "01",
    title: "Enquiry",
    description:
      "The buyer shares product specifications, quantity, destination and commercial requirements.",
    icon: Mail,
  },
  {
    number: "02",
    title: "Initial review",
    description:
      "TerraLink reviews the enquiry and considers whether it can facilitate a relevant commercial introduction.",
    icon: Search,
  },
  {
    number: "03",
    title: "Introduction",
    description:
      "Where appropriate, relevant parties may be introduced for preliminary discussions and information exchange.",
    icon: Handshake,
  },
  {
    number: "04",
    title: "Further coordination",
    description:
      "The parties can discuss independent verification, documentation, commercial terms and next steps.",
    icon: FileCheck2,
  },
];

const tradePrinciples = [
  "Appropriate supplier and buyer information",
  "Independent assay and verification arrangements where applicable",
  "Relevant origin and supporting documentation",
  "Applicable export, import and regulatory requirements",
  "Clear commercial terms agreed by the transaction parties",
  "Responsible sourcing and due diligence considerations",
];

export default function Gold() {
  useEffect(() => {
    const previousTitle = document.title;

    document.title =
      "Gold Sourcing & Trade Facilitation | TerraLink Sourcing & Trade Ltd";

    const description =
      "Explore TerraLink's gold sourcing and trade facilitation services, including gold doré, bullion and alluvial gold. Connecting African suppliers and international buyers.";

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    const createdDescription = !metaDescription;

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }

    const previousDescription = metaDescription.getAttribute("content");
    metaDescription.setAttribute("content", description);

    let canonical = document.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonical;

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    const previousCanonical = canonical.getAttribute("href");
    canonical.setAttribute(
      "href",
      "https://terralinksourcing.com/gold"
    );

    return () => {
      document.title = previousTitle;

      if (previousDescription === null) {
        metaDescription.removeAttribute("content");
      } else {
        metaDescription.setAttribute("content", previousDescription);
      }

      if (createdDescription) {
        metaDescription.remove();
      }

      if (previousCanonical === null) {
        canonical.removeAttribute("href");
      } else {
        canonical.setAttribute("href", previousCanonical);
      }

      if (createdCanonical) {
        canonical.remove();
      }
    };
  }, []);

  return (
    <main className="tl-gold-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="gold-hero" id="gold-home">
        <div className="gold-hero-image-wrap">
          <img
            className="gold-hero-image"
            src={goldDore}
            alt="Gold doré presented as a gold sourcing category"
            fetchPriority="high"
          />
        </div>

        <div className="gold-hero-overlay" />

        <div className="gold-hero-grain" />

        <div className="gold-hero-content">
          <div className="gold-hero-eyebrow">
            <span className="gold-eyebrow-line" />
            <span>DIVISION 01</span>
            <span className="gold-eyebrow-divider">/</span>
            <span>GOLD SOURCING</span>
          </div>

          <h1>
            African Gold.
            <br />
            <em>Global Connections.</em>
          </h1>

          <p className="gold-hero-description">
            Connecting international buyers with African gold sourcing
            opportunities through structured introductions, preliminary
            coordination and professional trade facilitation.
          </p>

          <div className="gold-hero-actions">
            <Link to="/contact" className="gold-button">
              Discuss a gold enquiry
              <ArrowUpRight size={17} />
            </Link>

            <a href="#gold-categories" className="gold-text-link">
              Explore gold categories
              <ArrowDown size={15} />
            </a>
          </div>

          <div className="gold-hero-bottom">
            <span>AFRICA-FOCUSED</span>
            <span className="gold-hero-bottom-dot" />
            <span>INTERNATIONALLY CONNECTED</span>
          </div>
        </div>

        <div className="gold-hero-side">
          <span>GOLD &amp; PRECIOUS STONES</span>
        </div>
      </section>

      {/* =====================================================
          INTRODUCTION
      ===================================================== */}

      <section className="gold-intro">
        <div className="gold-section-label">
          <span>01 / THE GOLD DIVISION</span>
          <span>UGANDA · AFRICA · INTERNATIONAL MARKETS</span>
        </div>

        <div className="gold-intro-grid">
          <div className="gold-intro-heading">
            <span className="gold-eyebrow gold-eyebrow-dark">
              OUR FLAGSHIP FOCUS
            </span>

            <h2>
              Connecting
              <br />
              <em>gold opportunities.</em>
            </h2>
          </div>

          <div className="gold-intro-copy">
            <p className="gold-intro-lead">
              A considered approach to African gold sourcing and
              international commercial engagement.
            </p>

            <p>
              TerraLink Sourcing &amp; Trade Ltd facilitates connections
              between international buyers and relevant African gold
              suppliers. Our role focuses on commercial introductions,
              preliminary information exchange and coordination that can
              help interested parties explore potential transactions.
            </p>

            <p>
              We operate as a sourcing and trade facilitation intermediary.
              Product ownership, physical supply, assay results, pricing,
              availability and transaction terms are established and
              verified by the relevant parties.
            </p>

            <Link to="/about" className="gold-inline-link">
              Understand our role
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================
          GOLD CATEGORIES
      ===================================================== */}

      <section className="gold-categories" id="gold-categories">
        <div className="gold-categories-heading">
          <div>
            <span className="gold-eyebrow gold-eyebrow-dark">
              GOLD PRODUCT CATEGORIES
            </span>

            <h2>
              Our primary
              <br />
              <em>gold interests.</em>
            </h2>
          </div>

          <p>
            Our flagship division focuses on selected gold categories.
            Each enquiry is considered according to its specifications,
            supporting information and commercial requirements.
          </p>
        </div>

        <div className="gold-grid">
          {goldCategories.map((item) => (
            <article
              className={`gold-card ${item.className}`}
              key={item.number}
            >
              <div className="gold-card-image">
                <img
                  src={item.image}
                  alt={`${item.name} category`}
                  loading="lazy"
                />

                <span className="gold-card-number">{item.number}</span>
                <span className="gold-card-category">GOLD</span>

                <div className="gold-card-image-caption">
                  <span>{item.subtitle}</span>
                </div>
              </div>

              <div className="gold-card-info">
                <div className="gold-card-info-top">
                  <span className="gold-card-index">
                    CATEGORY {item.number}
                  </span>

                  <h3>{item.name}</h3>

                  <p>{item.description}</p>
                </div>

                <Link
                  to="/contact"
                  className="gold-card-link"
                  aria-label={`Enquire about ${item.name}`}
                >
                  <span>Discuss this category</span>
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="gold-category-note">
          <span className="gold-note-mark">i</span>
          <p>
            Categories shown represent areas of trade facilitation
            interest. Images are illustrative and do not represent
            confirmed inventory, ownership, origin, quality or current
            availability.
          </p>
        </div>
      </section>

      {/* =====================================================
          BUYER REQUIREMENTS
      ===================================================== */}

      <section className="gold-buyer" id="gold-buyers">
        <div className="gold-buyer-visual">
          <img
            src={goldBars}
            alt="Gold bullion bars illustrating a gold sourcing enquiry"
            loading="lazy"
          />

          <div className="gold-buyer-visual-overlay" />

          <div className="gold-buyer-visual-caption">
            <span>INTERNATIONAL BUYER ENQUIRIES</span>
            <strong>Start with clarity.</strong>
          </div>
        </div>

        <div className="gold-buyer-content">
          <span className="gold-eyebrow gold-eyebrow-dark">
            FOR INTERNATIONAL BUYERS
          </span>

          <h2>
            Tell us what
            <br />
            <em>you need.</em>
          </h2>

          <p className="gold-buyer-lead">
            Clear requirements help establish whether an enquiry is
            suitable for further commercial engagement.
          </p>

          <p className="gold-buyer-description">
            If you are seeking to explore an African gold sourcing
            opportunity, provide the essential details of your requirement.
            This gives us a clearer basis for an initial review.
          </p>

          <div className="gold-requirements">
            {buyerRequirements.map((item) => (
              <div className="gold-requirement" key={item.number}>
                <span className="gold-requirement-number">
                  {item.number}
                </span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <Link to="/contact" className="gold-button gold-button-dark">
            Submit a buyer enquiry
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* =====================================================
          TRADE PROCESS
      ===================================================== */}

      <section className="gold-process" id="gold-process">
        <div className="gold-process-heading">
          <div>
            <span className="gold-eyebrow">
              HOW WE FACILITATE
            </span>

            <h2>
              A structured
              <br />
              <em>commercial process.</em>
            </h2>
          </div>

          <p>
            Every opportunity begins with a clear enquiry and proceeds
            according to the information, suitability and requirements
            of the parties involved.
          </p>
        </div>

        <div className="gold-process-grid">
          {tradeSteps.map((step) => {
            const StepIcon = step.icon;

            return (
              <article className="gold-process-card" key={step.number}>
                <div className="gold-process-card-top">
                  <span>{step.number}</span>
                  <StepIcon size={23} strokeWidth={1.4} />
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

                <div className="gold-process-card-line" />
              </article>
            );
          })}
        </div>

        <div className="gold-process-footer">
          <span>FROM INITIAL ENQUIRY TO COMMERCIAL INTRODUCTION</span>
          <Link to="/contact">
            Discuss your requirements
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* =====================================================
          RESPONSIBLE TRADE
      ===================================================== */}

      <section className="gold-standards" id="gold-standards">
        <div className="gold-standards-content">
          <span className="gold-eyebrow gold-eyebrow-dark">
            RESPONSIBLE TRADE CONSIDERATIONS
          </span>

          <h2>
            Commercial clarity.
            <br />
            <em>Responsible engagement.</em>
          </h2>

          <p className="gold-standards-lead">
            Mineral trade requires more than a product description.
            Relevant parties must consider verification, documentation
            and applicable legal requirements.
          </p>

          <p>
            TerraLink encourages appropriate due diligence and clear
            communication throughout preliminary commercial engagement.
            Independent verification and transaction decisions remain
            matters for the relevant buyers, suppliers and qualified
            service providers.
          </p>

          <div className="gold-standards-list">
            {tradePrinciples.map((principle) => (
              <div className="gold-standard-item" key={principle}>
                <CheckCircle2 size={17} />
                <span>{principle}</span>
              </div>
            ))}
          </div>

          <div className="gold-standards-caution">
            <ShieldCheck size={20} />
            <p>
              TerraLink does not represent that a product, supplier,
              assay, licence or transaction has been independently
              verified unless that verification has actually been
              completed and documented.
            </p>
          </div>
        </div>

        <div className="gold-standards-visual">
          <img
            src={goldNuggets}
            alt="Natural gold nuggets"
            loading="lazy"
          />

          <div className="gold-standards-visual-label">
            <span>TRADE WITH</span>
            <strong>Clarity.</strong>
          </div>

          <div className="gold-standards-visual-number">
            01
          </div>
        </div>
      </section>

      {/* =====================================================
          PRECIOUS STONES - SECONDARY DIVISION
      ===================================================== */}

      <section className="gold-gemstones" id="precious-stones">
        <div className="gold-gemstones-image">
          <img
            src={stones}
            alt="Precious stones representing TerraLink's secondary gemstone interests"
            loading="lazy"
          />
        </div>

        <div className="gold-gemstones-content">
          <span className="gold-eyebrow gold-eyebrow-dark">
            ADDITIONAL CATEGORY
          </span>

          <h2>
            Precious stones.
            <br />
            <em>Selected opportunities.</em>
          </h2>

          <p>
            Beyond our primary focus on gold, TerraLink may also facilitate
            enquiries involving selected African precious stones, subject
            to product information, sourcing requirements and appropriate
            verification.
          </p>

          <div className="gold-gemstone-tags">
            <span>Tanzanite</span>
            <span>Emeralds</span>
            <span>Rubies</span>
            <span>Sapphires</span>
          </div>

          <Link to="/contact" className="gold-inline-link">
            Discuss a gemstone enquiry
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="gold-cta" id="gold-enquiry">
        <div className="gold-cta-inner">
          <div className="gold-cta-left">
            <span className="gold-eyebrow">
              YOUR GOLD SOURCING ENQUIRY
            </span>

            <h2>
              Serious about
              <br />
              <em>an African gold opportunity?</em>
            </h2>

            <p>
              Share your requirements with TerraLink. We welcome
              considered enquiries from international buyers and
              relevant commercial counterparties.
            </p>

            <Link to="/contact" className="gold-button">
              Contact TerraLink
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="gold-cta-mark">
            <Gem size={82} strokeWidth={0.8} />
            <span>TERRALINK</span>
            <small>SOURCING &amp; TRADE LTD</small>
          </div>
        </div>
      </section>

      {/* =====================================================
          DISCLAIMER
      ===================================================== */}

      <div className="gold-page-disclaimer">
        <Scale size={16} />

        <p>
          TerraLink Sourcing &amp; Trade Ltd operates as a sourcing and
          trade facilitation intermediary. It does not represent itself
          as the owner or producer of the products presented on this page.
          Product availability, origin, quality, assay, ownership,
          documentation, supplier credentials and transaction terms
          require appropriate verification by the relevant parties.
          All transactions remain subject to applicable laws and
          regulatory requirements.
        </p>
      </div>

    </main>
  );
}
