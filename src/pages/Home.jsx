
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TradeTicker from "../components/TradeTicker";
import "./Home.css";

import goldBars from "../assets/gold-bars.jpg";
import goldNuggets from "../assets/gold-nuggets.jpg";
import goldDore from "../assets/gold-dore.jpg";
import goldFlakes from "../assets/gold-flakes.jpg";
import artPainting from "../assets/art-painting.jpg";
import artPortrait from "../assets/art-portrait.jpg";
import artAbstract from "../assets/art-abstract.jpg";
import artArtist from "../assets/art-artist.jpg";
import stones from "../assets/stones.jpg";
import crafts from "../assets/crafts.jpg";

const EMAIL = "info@terralinksourcing.com";

const heroSlides = [
  {
    eyebrow: "GOLD SOURCING · TRADE FACILITATION",
    title: <>African gold.<br /><em>Connected to global markets.</em></>,
    description:
      "Connecting international buyers with African gold sourcing opportunities through structured introductions and trade facilitation.",
    image: goldBars,
    label: "OUR FLAGSHIP SOURCING FOCUS",
  },
  {
    eyebrow: "GOLD DORÉ · BULLION · ALLUVIAL GOLD",
    title: <>A clearer path to<br /><em>African gold supply.</em></>,
    description:
      "We work to identify relevant suppliers, coordinate preliminary information and facilitate direct commercial engagement between buyers and suppliers.",
    image: goldDore,
    label: "GOLD SOURCING & TRADE",
  },
  {
    eyebrow: "AFRICAN PAINTINGS · ORIGINAL ARTWORK",
    title: <>African art.<br /><em>Distinctive stories.</em></>,
    description:
      "Connecting international art buyers with African paintings, contemporary artwork and distinctive creative expressions.",
    image: artPainting,
    label: "ART & PAINTINGS",
  },
];

const goldProducts = [
  {
    number: "01",
    name: "Gold doré",
    category: "PRIMARY GOLD INTEREST",
    image: goldDore,
    description:
      "Sourcing enquiries for gold doré, subject to supplier, origin, assay and documentation verification.",
  },
  {
    number: "02",
    name: "Gold bullion",
    category: "REFINED GOLD",
    image: goldBars,
    description:
      "Facilitating buyer enquiries for refined gold products and relevant commercial supply opportunities.",
  },
  {
    number: "03",
    name: "Alluvial gold",
    category: "GOLD SOURCING",
    image: goldNuggets,
    description:
      "Connecting interested buyers with potential alluvial gold suppliers, subject to applicable legal and technical checks.",
  },
];

const artProducts = [
  {
    number: "01",
    name: "Original African paintings",
    category: "ORIGINAL ARTWORK",
    image: artPainting,
    description:
      "Original paintings by African artists, with artist and artwork details established for each opportunity.",
  },
  {
    number: "02",
    name: "Contemporary African art",
    category: "CONTEMPORARY",
    image: artAbstract,
    description:
      "Contemporary visual art reflecting individual perspectives, evolving styles and creative expression.",
  },
  {
    number: "03",
    name: "Traditional paintings",
    category: "CULTURAL EXPRESSION",
    image: artPortrait,
    description:
      "Paintings and visual works inspired by African heritage, stories, communities and artistic traditions.",
  },
];

const additionalProducts = [
  "Selected gemstones",
  "Sculptures",
  "Handcrafted artwork",
  "Other African commodities",
];

const processSteps = [
  {
    number: "01",
    title: "Understand the requirement",
    description:
      "We establish the buyer's product requirements, specifications, indicative quantities, destination and commercial expectations.",
  },
  {
    number: "02",
    title: "Identify potential suppliers",
    description:
      "We work to identify relevant suppliers, producers, dealers, artists or galleries according to the enquiry.",
  },
  {
    number: "03",
    title: "Coordinate preliminary information",
    description:
      "We coordinate the review of available supplier and product information. Preliminary checks are not independent certification or a guarantee.",
  },
  {
    number: "04",
    title: "Facilitate introductions",
    description:
      "Where an appropriate opportunity is identified, we facilitate direct communication between the relevant commercial parties.",
  },
  {
    number: "05",
    title: "Support engagement",
    description:
      "We may assist with communication and coordination around relevant commercial information and documentation.",
  },
  {
    number: "06",
    title: "Enable direct commercial discussions",
    description:
      "Buyers and suppliers remain responsible for their own due diligence, agreements, payments and regulatory obligations.",
  },
];

const faqs = [
  {
    question: "What is TerraLink's main business focus?",
    answer:
      "Gold sourcing and trade facilitation is TerraLink's primary business focus. African paintings and artwork form our second major division. Other products, including selected gemstones and additional African commodities, may be considered where relevant.",
  },
  {
    question: "Does TerraLink own or sell the gold displayed?",
    answer:
      "TerraLink operates as a sourcing and trade facilitation intermediary. Images and product references illustrate areas of sourcing interest and do not represent TerraLink-owned inventory. Specific supply, ownership, availability, origin and documentation must be established and independently verified for each opportunity.",
  },
  {
    question: "How does TerraLink work with international gold buyers?",
    answer:
      "Buyers share their requirements, specifications, indicative quantities and destination market. TerraLink reviews the enquiry and may work to identify relevant suppliers, coordinate preliminary information and facilitate introductions where a suitable opportunity is identified.",
  },
  {
    question: "How are gold quality and origin established?",
    answer:
      "Gold quality, purity, weight, origin and other material details should be established through appropriate documentation and independent technical assessment. Buyers should use qualified independent assayers, laboratories and inspection professionals where appropriate.",
  },
  {
    question: "What kind of African art does TerraLink source?",
    answer:
      "Our art focus includes original African paintings, contemporary African artwork and traditional paintings. Selected sculptures and handcrafted artwork may also be considered. Artist identity, artwork details, provenance where available, authenticity and relevant rights should be established for each work.",
  },
  {
    question: "Does TerraLink guarantee artwork authenticity or provenance?",
    answer:
      "No. Artwork details and provenance must be supported by appropriate evidence. Buyers should independently assess artist attribution, authenticity, ownership, provenance, intellectual property and any applicable cultural property or export requirements.",
  },
  {
    question: "Does TerraLink handle buyer payments?",
    answer:
      "Buyers and suppliers are the respective commercial parties and should agree payment arrangements directly through appropriate, documented channels. Do not send funds based solely on an introduction, informal message or unverified payment instruction.",
  },
  {
    question: "Can TerraLink assist with export documentation?",
    answer:
      "TerraLink may support communication and coordination around relevant documentation. Required permits, licences, customs records and approvals depend on the commodity, country of origin, destination and parties involved. The responsible parties must ensure all legal requirements are met.",
  },
  {
    question: "Can artists, galleries and suppliers approach TerraLink?",
    answer:
      "Yes. Gold suppliers, producers, licensed dealers, artists, galleries and other relevant businesses can submit an enquiry describing their business, location, products and available supporting information. Submission does not guarantee approval, representation or a buyer introduction.",
  },
  {
    question: "How do I start a sourcing enquiry?",
    answer:
      "Use the buyer enquiry form on this page. Include the product, specifications, quantity, destination country and your business contact details. The form prepares an email for you to review and send using your email application.",
  },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
    >
      {diagonal ? (
        <path
          d="M6 18 18 6M7 6h11v11"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M4 12h15m-6-6 6 6-6 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

function sendEmail(subject, body) {
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

function BuyerSourcingForm() {
  const [form, setForm] = useState({
    product: "",
    otherProduct: "",
    quantity: "",
    specifications: "",
    destination: "",
    company: "",
    name: "",
    email: "",
    message: "",
  });

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const selectedProduct =
      form.product === "Other" ? form.otherProduct : form.product;

    const body = [
      "TERRALINK INTERNATIONAL BUYER SOURCING ENQUIRY",
      "==============================================",
      "",
      `Product: ${selectedProduct}`,
      `Required quantity: ${form.quantity}`,
      `Specifications: ${form.specifications || "Not specified"}`,
      `Destination country: ${form.destination}`,
      "",
      "BUYER DETAILS",
      `Company: ${form.company}`,
      `Contact person: ${form.name}`,
      `Business email: ${form.email}`,
      "",
      "ADDITIONAL REQUIREMENTS",
      form.message || "None provided",
      "",
      "I understand that TerraLink acts as a sourcing and trade facilitation intermediary. Supplier availability, product details, ownership, origin and commercial terms are subject to verification.",
    ].join("\n");

    sendEmail(`TerraLink Buyer Enquiry — ${selectedProduct}`, body);
  };

  return (
    <section className="tl-buyer-enquiry" id="buyer-enquiry">
      <div className="tl-buyer-enquiry-inner">
        <div className="tl-buyer-enquiry-intro">
          <span className="tl-overline">INTERNATIONAL BUYER ENQUIRIES</span>
          <h2>
            Tell us what
            <br />
            you're looking <em>to source.</em>
          </h2>
          <p>
            Whether your requirement is gold or African artwork, share
            your specifications with our team. We will review your enquiry
            and explore whether relevant supplier connections may be
            available.
          </p>

          <div className="tl-enquiry-points">
            <div><span>01</span><p>Describe the product and your specifications.</p></div>
            <div><span>02</span><p>Tell us your required quantity and destination.</p></div>
            <div><span>03</span><p>We review your enquiry and consider relevant connections.</p></div>
          </div>

          <p className="tl-enquiry-disclaimer">
            Submitting an enquiry does not guarantee supplier availability,
            product verification or a completed transaction. Buyers and
            suppliers remain responsible for their own due diligence and
            commercial agreements.
          </p>
        </div>

        <form className="tl-buyer-form" onSubmit={handleSubmit}>
          <div className="tl-form-heading">
            <span>01 — SOURCING REQUEST</span>
            <h3>Buyer enquiry details</h3>
            <p>Fields marked * are required.</p>
          </div>

          <div className="tl-form-grid">
            <label>
              Product of interest *
              <select name="product" value={form.product} onChange={updateField} required>
                <option value="">Select a product</option>
                <optgroup label="Gold — Primary Focus">
                  <option value="Gold doré">Gold doré</option>
                  <option value="Gold bullion">Gold bullion</option>
                  <option value="Alluvial gold">Alluvial gold</option>
                  <option value="Other gold product">Other gold product</option>
                </optgroup>
                <optgroup label="African Art — Second Major Division">
                  <option value="Original African paintings">Original African paintings</option>
                  <option value="Contemporary African artwork">Contemporary African artwork</option>
                  <option value="Traditional African paintings">Traditional African paintings</option>
                  <option value="Sculptures and handcrafted artwork">Sculptures and handcrafted artwork</option>
                </optgroup>
                <optgroup label="Additional Sourcing">
                  <option value="Selected gemstones">Selected gemstones</option>
                  <option value="Other African commodities">Other African commodities</option>
                </optgroup>
                <option value="Other">Other</option>
              </select>
            </label>

            {form.product === "Other" && (
              <label>
                Please specify *
                <input
                  name="otherProduct"
                  value={form.otherProduct}
                  onChange={updateField}
                  placeholder="What would you like to source?"
                  required
                />
              </label>
            )}

            <label>
              Required quantity *
              <input
                name="quantity"
                type="text"
                placeholder="Quantity, units or number of artworks"
                value={form.quantity}
                onChange={updateField}
                required
              />
            </label>

            <label className="tl-form-full">
              Specifications
              <textarea
                name="specifications"
                rows="3"
                placeholder="Gold purity, form, assay requirements, artwork medium, dimensions, artist or other details."
                value={form.specifications}
                onChange={updateField}
              />
            </label>

            <label>
              Destination country *
              <input
                name="destination"
                type="text"
                placeholder="e.g. United Arab Emirates"
                value={form.destination}
                onChange={updateField}
                required
              />
            </label>

            <label>
              Company / organisation *
              <input
                name="company"
                type="text"
                placeholder="Your business name"
                value={form.company}
                onChange={updateField}
                required
              />
            </label>

            <label>
              Contact person *
              <input
                name="name"
                type="text"
                placeholder="Full name"
                value={form.name}
                onChange={updateField}
                required
              />
            </label>

            <label>
              Business email *
              <input
                name="email"
                type="email"
                placeholder="you@company.com"
                value={form.email}
                onChange={updateField}
                required
              />
            </label>

            <label className="tl-form-full">
              Additional information
              <textarea
                name="message"
                rows="4"
                placeholder="Tell us about your sourcing requirements, preferred timelines and other relevant details."
                value={form.message}
                onChange={updateField}
              />
            </label>
          </div>

          <button type="submit" className="tl-button tl-button-gold tl-form-submit">
            Prepare my sourcing enquiry <ArrowIcon diagonal />
          </button>

          <p className="tl-form-privacy">
            This form prepares an email using your device's email
            application. It does not submit information to a website
            database.
          </p>
        </form>
      </div>
    </section>
  );
}

function SupplierEnquiry() {
  const [form, setForm] = useState({
    business: "",
    contact: "",
    email: "",
    country: "",
    category: "",
    products: "",
    capacity: "",
    documents: "",
    message: "",
  });

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const body = [
      "TERRALINK SUPPLIER / ARTIST ENQUIRY",
      "===================================",
      "",
      `Business / Artist / Organisation: ${form.business}`,
      `Contact Person: ${form.contact}`,
      `Business Email: ${form.email}`,
      `Country / Location: ${form.country}`,
      `Business Category: ${form.category}`,
      `Products / Artwork Offered: ${form.products}`,
      `Indicative Supply Capacity: ${form.capacity || "Not specified"}`,
      `Available Supporting Information: ${form.documents || "Not specified"}`,
      "",
      "ADDITIONAL INFORMATION",
      form.message || "None provided",
      "",
      "I understand that submitting this enquiry does not guarantee supplier approval, representation, buyer introductions or a commercial transaction.",
    ].join("\n");

    sendEmail(`TerraLink Supplier Enquiry — ${form.business}`, body);
  };

  return (
    <section className="tl-supplier-enquiry" id="supplier-enquiry">
      <div className="tl-supplier-enquiry-inner">
        <div className="tl-supplier-enquiry-copy">
          <span className="tl-overline">FOR SUPPLIERS · PRODUCERS · ARTISTS</span>
          <h2>
            Have something
            <br />
            valuable to <em>bring to market?</em>
          </h2>
          <p>
            We welcome enquiries from relevant gold suppliers, producers,
            licensed dealers, African artists, galleries and businesses
            interested in developing commercial connections with potential
            buyers.
          </p>

          <div className="tl-supplier-benefits">
            <div><span>01</span><p>Introduce your business, artistic practice or organisation.</p></div>
            <div><span>02</span><p>Describe your products, artwork and available capacity.</p></div>
            <div><span>03</span><p>Tell us what supporting information is available.</p></div>
          </div>

          <p className="tl-supplier-disclaimer">
            Supplier and artist enquiries are reviewed on a preliminary
            basis. Submission does not establish a supplier relationship,
            confirm credentials, guarantee buyer interest or authorise
            regulated activities.
          </p>
        </div>

        <form className="tl-supplier-form" onSubmit={handleSubmit}>
          <div className="tl-form-heading">
            <span>02 — SUPPLIER / ARTIST INTRODUCTION</span>
            <h3>Tell us about your offering</h3>
            <p>Fields marked * are required.</p>
          </div>

          <div className="tl-form-grid">
            <label>
              Business / artist name *
              <input name="business" value={form.business} onChange={updateField} required placeholder="Registered business, artist or gallery name" />
            </label>

            <label>
              Contact person *
              <input name="contact" value={form.contact} onChange={updateField} required placeholder="Full name" />
            </label>

            <label>
              Business email *
              <input name="email" type="email" value={form.email} onChange={updateField} required placeholder="name@business.com" />
            </label>

            <label>
              Country / operating location *
              <input name="country" value={form.country} onChange={updateField} required placeholder="Country and region" />
            </label>

            <label className="tl-form-full">
              Business category *
              <select name="category" value={form.category} onChange={updateField} required>
                <option value="">Select your category</option>
                <optgroup label="Gold — Primary Focus">
                  <option value="Gold producer">Gold producer</option>
                  <option value="Gold supplier / dealer">Gold supplier / dealer</option>
                  <option value="Licensed gold exporter">Licensed gold exporter</option>
                </optgroup>
                <optgroup label="African Art">
                  <option value="African artist / painter">African artist / painter</option>
                  <option value="Art gallery">Art gallery</option>
                  <option value="Art dealer">Art dealer</option>
                  <option value="Sculptor / craft artist">Sculptor / craft artist</option>
                </optgroup>
                <optgroup label="Additional Categories">
                  <option value="Gemstone supplier">Gemstone supplier</option>
                  <option value="Other producer / supplier">Other producer / supplier</option>
                </optgroup>
              </select>
            </label>

            <label className="tl-form-full">
              Products / artwork offered *
              <textarea
                name="products"
                rows="4"
                value={form.products}
                onChange={updateField}
                required
                placeholder="For gold: describe product form, grade, origin and available supply. For artwork: describe the artist, paintings, medium, dimensions, collection and available works."
              />
            </label>

            <label className="tl-form-full">
              Indicative supply capacity
              <input name="capacity" value={form.capacity} onChange={updateField} placeholder="Approximate quantities, production capacity or number of available artworks" />
            </label>

            <label className="tl-form-full">
              Available supporting information
              <textarea
                name="documents"
                rows="3"
                value={form.documents}
                onChange={updateField}
                placeholder="For example: relevant licences, business records, product records, assay information, artist profile, artwork catalogue or provenance information. Do not email sensitive documents at this stage."
              />
            </label>

            <label className="tl-form-full">
              Additional information
              <textarea name="message" rows="3" value={form.message} onChange={updateField} placeholder="Anything else you would like TerraLink to know?" />
            </label>
          </div>

          <button type="submit" className="tl-button tl-button-dark tl-form-submit">
            Prepare supplier enquiry <ArrowIcon diagonal />
          </button>

          <p className="tl-form-privacy">
            This form prepares an email using your device's email
            application. It does not submit information to a website
            database.
          </p>
        </form>
      </div>
    </section>
  );
}

function BuyerConfidence() {
  return (
    <section className="tl-confidence" id="buyer-confidence">
      <div className="tl-confidence-inner">
        <div className="tl-confidence-heading">
          <span className="tl-overline">A RESPONSIBLE APPROACH TO TRADE</span>
          <h2>Commercial confidence<br />begins with <em>clarity.</em></h2>
          <p>
            Gold and artwork require different forms of assessment.
            Buyers should understand what can be coordinated, what must
            be independently verified and who is responsible at every stage.
          </p>
        </div>

        <div className="tl-confidence-grid">
          <article className="tl-confidence-card">
            <span className="tl-confidence-number">01</span>
            <span className="tl-overline">GOLD SOURCING</span>
            <h3>Product information &amp; independent assessment</h3>
            <p>
              Relevant considerations include supplier identity, legal
              authority to trade, origin information, traceability,
              available documentation, weight, purity and independent
              assay or inspection.
            </p>
            <ul>
              <li>Supplier and counterparty checks</li>
              <li>Available origin and product documentation</li>
              <li>Independent assay and inspection coordination</li>
              <li>Applicable export and regulatory requirements</li>
            </ul>
          </article>

          <article className="tl-confidence-card">
            <span className="tl-confidence-number">02</span>
            <span className="tl-overline">AFRICAN ART &amp; PAINTINGS</span>
            <h3>Artist identity, artwork details &amp; provenance</h3>
            <p>
              Relevant considerations include artist identity, title,
              medium, dimensions, ownership, provenance where available,
              authenticity, intellectual property and cultural context.
            </p>
            <ul>
              <li>Artist or gallery identity</li>
              <li>Artwork descriptions and catalogue information</li>
              <li>Ownership, authenticity and provenance evidence</li>
              <li>Rights, packing, shipping and export requirements</li>
            </ul>
          </article>
        </div>

        <div className="tl-confidence-boundaries">
          <div>
            <span className="tl-overline">IMPORTANT TO EVERY BUYER</span>
            <h3>Trust should be supported by evidence.</h3>
          </div>
          <ul>
            <li>A supplier introduction is not a guarantee of authenticity, availability, quality or performance.</li>
            <li>Preliminary document reviews are not a substitute for independent legal, regulatory, financial or technical due diligence.</li>
            <li>Buyers should independently verify counterparties, documentation, product specifications and payment instructions before committing funds.</li>
            <li>No transaction should proceed on the strength of photographs, informal promises or unverified documents alone.</li>
            <li>Regulated activities must be conducted by appropriately authorised parties and in accordance with applicable laws.</li>
          </ul>
        </div>

        <div className="tl-confidence-cta">
          <div>
            <span className="tl-overline">READY TO DISCUSS A REQUIREMENT?</span>
            <h3>Start with your sourcing mandate.</h3>
            <p>Tell us what you need, your specifications, intended quantity and destination market.</p>
          </div>
          <a href="#buyer-enquiry" className="tl-button tl-button-gold">
            Submit buyer enquiry <ArrowIcon diagonal />
          </a>
        </div>
      </div>
    </section>
  );
}

function CompanyTransparency() {
  return (
    <section className="tl-company-transparency" id="company-information">
      <div className="tl-company-transparency-inner">
        <div className="tl-company-transparency-heading">
          <span className="tl-overline">THE COMPANY BEHIND THE CONNECTION</span>
          <h2>Clear about who<br />we are <em>and what we do.</em></h2>
          <p>Professional trade relationships begin with clarity. Here is the company information and the scope of TerraLink's role.</p>
        </div>

        <div className="tl-company-information">
          <div><span>COMPANY NAME</span><strong>TerraLink Sourcing &amp; Trade Ltd</strong></div>
          <div><span>HEAD OFFICE</span><strong>Plot 10 Mackenzie Vale Road, Kololo, Kampala, Uganda</strong></div>
          <div><span>BUSINESS EMAIL</span><strong><a href={`mailto:${EMAIL}`}>{EMAIL}</a></strong></div>
          <div><span>CORE BUSINESS</span><strong>Sourcing and trade facilitation</strong></div>
          <div><span>PRIMARY FOCUS</span><strong>Gold sourcing and trade facilitation</strong></div>
          <div><span>SECOND MAJOR DIVISION</span><strong>African paintings and artwork</strong></div>
        </div>

        <div className="tl-company-role">
          <div>
            <span className="tl-overline">WHAT OUR ROLE MEANS</span>
            <h3>We facilitate commercial connections — we do not replace the parties.</h3>
          </div>
          <p>
            TerraLink is positioned as an intermediary connecting potential
            buyers and suppliers. Buyers and suppliers are responsible for
            their own contractual arrangements, product verification,
            payments, regulatory obligations and transaction decisions.
          </p>
        </div>

        <p className="tl-company-disclaimer">
          Company registration details, tax identification, licences,
          certifications and specific supplier relationships should be
          independently confirmed through appropriate official records
          and documentation. This website does not represent unverified
          registration numbers, regulatory approvals or certifications
          as established facts.
        </p>
      </div>
    </section>
  );
}

function BuyerFAQ() {
  return (
    <section className="tl-faq" id="frequently-asked-questions">
      <div className="tl-faq-inner">
        <div className="tl-faq-heading">
          <span className="tl-overline">BEFORE YOU GET IN TOUCH</span>
          <h2>Questions worth<br /><em>answering.</em></h2>
          <p>Practical details about our role, sourcing process and what buyers, suppliers and artists should expect.</p>
        </div>

        <div className="tl-faq-list">
          {faqs.map((faq, index) => (
            <details className="tl-faq-item" key={faq.question}>
              <summary>
                <span className="tl-faq-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="tl-faq-question">{faq.question}</span>
                <span className="tl-faq-toggle" aria-hidden="true">+</span>
              </summary>
              <div className="tl-faq-answer"><p>{faq.answer}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductGallery({ products, type = "gold" }) {
  return (
    <div className={`tl-product-gallery tl-product-gallery-${type}`}>
      {products.map((product, index) => (
        <article className={`tl-product-item ${index === 0 ? "tl-product-featured" : ""}`} key={product.name}>
          <div className="tl-product-image">
            <img src={product.image} alt={product.name} loading="lazy" />
            <span className="tl-product-number">{product.number}</span>
            <span className="tl-product-open"><ArrowIcon diagonal /></span>
          </div>
          <div className="tl-product-meta">
            <span>{product.category}</span>
            <span>{product.number} / 03</span>
          </div>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </article>
      ))}
    </div>
  );
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeProcess, setActiveProcess] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  const slide = heroSlides[activeSlide];
  const process = processSteps[activeProcess];

  return (
    <main className="tl-home">
      <section className="tl-hero" id="home">
        <div className="tl-hero-media">
          {heroSlides.map((item, index) => (
            <div
              className={`tl-hero-image ${activeSlide === index ? "active" : ""}`}
              key={item.eyebrow}
              style={{ backgroundImage: `url("${item.image}")` }}
              aria-hidden="true"
            />
          ))}
        </div>

        <div className="tl-hero-shade" />
        <div className="tl-hero-grain" />

        <div className="tl-hero-content">
          <div className="tl-hero-eyebrow">
            <span className="tl-eyebrow-line" />
            <span>{slide.eyebrow}</span>
          </div>

          <div className="tl-hero-heading-wrap">
            <h1 key={activeSlide} className="tl-hero-heading">{slide.title}</h1>
          </div>

          <p className="tl-hero-description">{slide.description}</p>

          <div className="tl-hero-actions">
            <Link to="/gold" className="tl-button tl-button-gold">
              Explore gold sourcing <ArrowIcon diagonal />
            </Link>
            <Link to="/contact" className="tl-button tl-button-outline">
              Start a conversation <ArrowIcon />
            </Link>
          </div>
        </div>

        <div className="tl-hero-bottom">
          <div className="tl-hero-pagination">
            {heroSlides.map((item, index) => (
              <button
                type="button"
                key={item.eyebrow}
                className={activeSlide === index ? "active" : ""}
                onClick={() => setActiveSlide(index)}
                aria-label={`Show slide ${index + 1}`}
                aria-pressed={activeSlide === index}
              />
            ))}
          </div>

          <a href="#introduction" className="tl-hero-scroll">
            <span>Scroll to discover</span>
            <span className="tl-scroll-arrow">↓</span>
          </a>

          <div className="tl-hero-index">
            <strong>0{activeSlide + 1}</strong>
            <span>/</span>
            <span>0{heroSlides.length}</span>
          </div>
        </div>

        <div className="tl-hero-side-label">TERRALINK SOURCING &amp; TRADE LTD</div>
      </section>

      <TradeTicker />

      <section className="tl-introduction" id="introduction">
        <div className="tl-section-topline">
          <span>01 / WHO WE ARE</span>
          <span>KAMPALA, UGANDA · CONNECTED GLOBALLY</span>
        </div>

        <div className="tl-intro-layout">
          <div className="tl-intro-heading">
            <span className="tl-overline">AFRICA-FOCUSED. INTERNATIONALLY CONNECTED.</span>
            <h2>Trade begins<br />with <em>connection.</em></h2>
            <div className="tl-intro-number">
              <span>01</span><span className="tl-intro-number-line" /><span>OUR POSITION</span>
            </div>
          </div>

          <div className="tl-intro-copy">
            <p className="tl-intro-lead">African gold and distinctive artwork, connected with international commercial demand.</p>
            <p>
              TerraLink Sourcing &amp; Trade Ltd is a sourcing and trade
              facilitation company with a primary focus on gold and a
              second major division dedicated to African paintings and artwork.
            </p>
            <p>
              We work to identify relevant suppliers, connect them with
              interested buyers and facilitate structured commercial
              engagement through introductions, preliminary information
              coordination and communication.
            </p>
            <p>Other African products and selected gemstones may also be considered as additional sourcing opportunities.</p>
            <Link to="/about" className="tl-text-link">Discover who we are <ArrowIcon diagonal /></Link>
          </div>
        </div>

        <div className="tl-intro-image-strip">
          <div className="tl-intro-image-large">
            <img src={goldBars} alt="Gold bullion representing TerraLink's primary sourcing focus" loading="lazy" />
            <span>GOLD SOURCING — OUR PRIMARY FOCUS</span>
          </div>
          <div className="tl-intro-image-small">
            <img src={artArtist} alt="African artist at work, representing the art division" loading="lazy" />
            <span>AFRICAN ART &amp; PAINTINGS</span>
          </div>
          <div className="tl-intro-image-caption">
            <span>OUR PURPOSE</span>
            <p>Creating meaningful commercial connections between African supply opportunities and international demand.</p>
          </div>
        </div>
      </section>

      <section className="tl-audience">
        <div className="tl-section-topline tl-section-topline-light">
          <span>02 / WHO WE CONNECT</span>
          <span>BUYERS · SELLERS · ARTISTS · SUPPLIERS</span>
        </div>

        <div className="tl-audience-heading">
          <span className="tl-overline">TWO SIDES. ONE COMMERCIAL CONNECTION.</span>
          <h2>Bringing supply and demand<br /><em>closer together.</em></h2>
          <p>We connect international buyers with potential African suppliers and artists through sourcing and trade facilitation.</p>
        </div>

        <div className="tl-audience-grid">
          <article className="tl-audience-card">
            <div className="tl-audience-card-image">
              <img src={goldBars} alt="Gold bullion for international gold sourcing enquiries" loading="lazy" />
              <span>01 / BUYERS</span>
            </div>
            <div className="tl-audience-card-content">
              <span className="tl-overline">FOR INTERNATIONAL BUYERS</span>
              <h3>Looking to source?</h3>
              <p>Share your gold or African artwork requirements. We work to identify relevant suppliers and facilitate commercial introductions where appropriate.</p>
              <a href="#buyer-enquiry" className="tl-text-link">Submit buyer enquiry <ArrowIcon diagonal /></a>
            </div>
          </article>

          <article className="tl-audience-card">
            <div className="tl-audience-card-image">
              <img src={artArtist} alt="African artist working on original artwork" loading="lazy" />
              <span>02 / SUPPLIERS &amp; ARTISTS</span>
            </div>
            <div className="tl-audience-card-content">
              <span className="tl-overline">FOR SELLERS, ARTISTS &amp; SUPPLIERS</span>
              <h3>Looking for markets?</h3>
              <p>Introduce your gold supply, paintings, artwork or business and tell us about the supporting information available.</p>
              <a href="#supplier-enquiry" className="tl-text-link">Submit supplier enquiry <ArrowIcon diagonal /></a>
            </div>
          </article>
        </div>

        <p className="tl-audience-note">
          TerraLink acts as a sourcing and trade facilitation intermediary.
          Buyers and suppliers remain the respective commercial parties
          to any transaction.
        </p>
      </section>

      <BuyerConfidence />

      <section className="tl-divisions" id="divisions">
        <div className="tl-section-topline tl-section-topline-light">
          <span>03 / OUR DIVISIONS</span>
          <span>GOLD FIRST · AFRICAN ART SECOND</span>
        </div>

        <div className="tl-divisions-heading">
          <span className="tl-overline">WHAT WE FACILITATE</span>
          <h2>Two major interests.<br /><em>One global outlook.</em></h2>
          <p>Our business is led by gold sourcing, complemented by a dedicated focus on African paintings and artwork.</p>
        </div>

        <article className="tl-division-primary">
          <div className="tl-division-primary-image">
            <img src={goldDore} alt="Gold doré representing the flagship gold sourcing division" loading="lazy" />
          </div>
          <div className="tl-division-primary-content">
            <span className="tl-division-number">DIVISION 01</span>
            <span className="tl-overline">FLAGSHIP BUSINESS · PRIMARY FOCUS</span>
            <h3>Gold sourcing<br /><em>&amp; trade facilitation.</em></h3>
            <p>
              Gold is the principal focus of TerraLink's sourcing activities.
              We work to connect interested international buyers with
              relevant African gold suppliers and facilitate structured
              commercial introductions.
            </p>
            <div className="tl-division-tags">
              <span>Gold doré</span><span>Gold bullion</span><span>Alluvial gold</span><span>Other gold products</span>
            </div>
            <Link to="/gold" className="tl-button tl-button-gold">Explore gold sourcing <ArrowIcon diagonal /></Link>
          </div>
          <span className="tl-division-vertical-label">PRIMARY BUSINESS DIVISION</span>
        </article>

        <article className="tl-division-secondary">
          <div className="tl-division-secondary-content">
            <span className="tl-division-number">DIVISION 02</span>
            <span className="tl-overline">AFRICAN ART &amp; PAINTINGS</span>
            <h3>Art that carries<br /><em>its own story.</em></h3>
            <p>
              Our second major division connects buyers with African
              paintings and artwork, including original, contemporary
              and traditional works. Artist identity, artwork details,
              ownership and provenance should be established for each
              opportunity.
            </p>
            <div className="tl-division-tags tl-division-tags-dark">
              <span>Original paintings</span><span>Contemporary art</span><span>Traditional works</span>
            </div>
            <Link to="/arts-crafts" className="tl-button tl-button-dark">Explore African art <ArrowIcon diagonal /></Link>
          </div>
          <div className="tl-division-secondary-image">
            <img src={artPainting} alt="African painting representing TerraLink's art division" loading="lazy" />
            <div className="tl-craft-image-note"><span>AFRICAN ART</span><span>PAINTINGS &amp; ORIGINAL WORKS</span></div>
          </div>
        </article>

        <div className="tl-additional-strip">
          <span className="tl-overline">ADDITIONAL SOURCING INTERESTS</span>
          <div>{additionalProducts.map((item) => <span key={item}>{item}</span>)}</div>
          <p>These are additional interests and do not carry the same priority as gold sourcing and African paintings.</p>
        </div>
      </section>

      <section className="tl-products" id="gold-products">
        <div className="tl-section-topline">
          <span>04 / GOLD SOURCING</span>
          <span>OUR PRIMARY PRODUCT INTEREST</span>
        </div>

        <div className="tl-products-heading">
          <div>
            <span className="tl-overline">AFRICAN GOLD · INTERNATIONAL BUYERS</span>
            <h2>Gold is at the<br /><em>heart of our focus.</em></h2>
          </div>
          <p>
            TerraLink facilitates sourcing enquiries for selected gold
            products. Each opportunity is subject to supplier review,
            independent technical assessment, applicable documentation
            and relevant regulatory requirements.
          </p>
        </div>

        <ProductGallery products={goldProducts} type="gold" />

        <div className="tl-products-footnote">
          <span className="tl-overline">IMPORTANT INFORMATION</span>
          <p>
            Product images are illustrative and do not represent TerraLink-owned
            inventory. Product availability, supplier authority, ownership,
            origin, purity, assay results and documentation must be
            independently established for each transaction.
          </p>
        </div>

        <div className="tl-gold-feature">
          <div className="tl-gold-feature-image">
            <img src={goldFlakes} alt="Gold flakes illustrating a gold sourcing interest" loading="lazy" />
          </div>
          <div className="tl-gold-feature-copy">
            <span className="tl-overline">A STRUCTURED APPROACH</span>
            <h3>Start with a clear<br /><em>gold sourcing mandate.</em></h3>
            <p>
              Tell us the gold product, specifications, indicative quantity
              and destination market. We will review your requirements and
              consider whether relevant supplier connections may be available.
            </p>
            <a href="#buyer-enquiry" className="tl-button tl-button-dark">Submit a gold enquiry <ArrowIcon diagonal /></a>
          </div>
        </div>
      </section>

      <section className="tl-art-section" id="african-art">
        <div className="tl-section-topline tl-section-topline-light">
          <span>05 / AFRICAN ART &amp; PAINTINGS</span>
          <span>OUR SECOND MAJOR DIVISION</span>
        </div>

        <div className="tl-art-heading">
          <div>
            <span className="tl-overline">ARTISTIC EXPRESSION · CULTURAL IDENTITY</span>
            <h2>African art.<br /><em>Distinctive perspectives.</em></h2>
          </div>
          <p>
            We facilitate enquiries for African paintings and original
            artwork, connecting interested buyers with potential artists,
            galleries and art suppliers. Each work should be assessed on
            its own merits and supporting evidence.
          </p>
        </div>

        <ProductGallery products={artProducts} type="art" />

        <div className="tl-art-feature">
          <div className="tl-art-feature-image">
            <img src={artArtist} alt="Artist creating original artwork" loading="lazy" />
          </div>
          <div className="tl-art-feature-copy">
            <span className="tl-overline">ARTISTS · GALLERIES · COLLECTORS</span>
            <h3>Connecting creative work<br /><em>with new audiences.</em></h3>
            <p>
              We welcome enquiries from artists, galleries and art
              suppliers interested in introducing original paintings
              and artwork to international buyers.
            </p>
            <Link to="/arts-crafts" className="tl-button tl-button-gold">Discover African art <ArrowIcon diagonal /></Link>
          </div>
        </div>

        <div className="tl-art-note">
          Artwork imagery is illustrative. Artist attribution, authenticity,
          ownership, provenance, intellectual property and any relevant
          cultural property or export requirements should be independently
          established before a transaction.
        </div>
      </section>

      <section className="tl-crafts" id="crafts">
        <div className="tl-crafts-background">
          <div className="tl-crafts-background-inner" />
        </div>
        <div className="tl-crafts-content">
          <span className="tl-overline">BEYOND OUR TWO CORE DIVISIONS</span>
          <div className="tl-crafts-heading">
            <h2>Additional African<br /><em>sourcing interests.</em></h2>
            <p>
              Alongside gold and African paintings, we may consider
              selected gemstones, sculptures, handcrafted artwork and
              other African commodities where a relevant enquiry arises.
            </p>
          </div>
          <div className="tl-crafts-gallery">
            <figure>
              <img src={stones} alt="Selected gemstones as an additional sourcing interest" loading="lazy" />
              <figcaption>SELECTED GEMSTONES</figcaption>
            </figure>
            <figure>
              <img src={crafts} alt="African handcrafted artwork" loading="lazy" />
              <figcaption>HANDCRAFTED ARTWORK</figcaption>
            </figure>
          </div>
          <div className="tl-crafts-bottom">
            <span>ADDITIONAL SOURCING · SUBJECT TO ENQUIRY</span>
            <Link to="/arts-crafts" className="tl-button tl-button-gold">Explore additional interests <ArrowIcon diagonal /></Link>
          </div>
        </div>
      </section>

      <section className="tl-process" id="our-process">
        <div className="tl-section-topline">
          <span>06 / HOW WE WORK</span>
          <span>A STRUCTURED INTRODUCTION PROCESS</span>
        </div>

        <div className="tl-process-layout">
          <div className="tl-process-heading">
            <span className="tl-overline">FROM REQUIREMENT TO CONNECTION</span>
            <h2>A clear process<br /><em>for every enquiry.</em></h2>
            <p>
              Every sourcing requirement is different. Our role is to
              understand the request, consider relevant connections and
              support communication between the commercial parties.
            </p>
            <a href="#buyer-enquiry" className="tl-text-link">Start an enquiry <ArrowIcon diagonal /></a>
          </div>

          <div className="tl-process-panel">
            <div className="tl-process-step-count">
              <span>STEP</span><strong>0{activeProcess + 1}</strong><span>OF 06</span>
            </div>
            <span className="tl-overline">{process.number} / SOURCING PROCESS</span>
            <h3>{process.title}</h3>
            <p>{process.description}</p>
            <div className="tl-process-progress">
              <span style={{ width: `${((activeProcess + 1) / processSteps.length) * 100}%` }} />
            </div>
            <div className="tl-process-controls">
              <button
                type="button"
                onClick={() => setActiveProcess((current) => current === 0 ? processSteps.length - 1 : current - 1)}
                aria-label="Previous process step"
              >←</button>
              <span>0{activeProcess + 1} <i>/</i> 06</span>
              <button
                type="button"
                onClick={() => setActiveProcess((current) => (current + 1) % processSteps.length)}
                aria-label="Next process step"
              >→</button>
            </div>
          </div>
        </div>

        <div className="tl-process-list">
          {processSteps.map((item, index) => (
            <button
              type="button"
              key={item.number}
              className={activeProcess === index ? "active" : ""}
              onClick={() => setActiveProcess(index)}
            >
              <span>{item.number}</span><strong>{item.title}</strong><ArrowIcon />
            </button>
          ))}
        </div>
      </section>

      <section className="tl-responsible" id="responsible-trade">
        <div className="tl-responsible-image">
          <img src={goldFlakes} alt="Fine gold flakes illustrating a gold sourcing interest" loading="lazy" />
          <div className="tl-responsible-image-label">
            <span>OUR COMMITMENT</span><span>RESPONSIBLE ENGAGEMENT</span>
          </div>
        </div>

        <div className="tl-responsible-content">
          <span className="tl-overline">BUILT AROUND TRUST</span>
          <h2>Responsible trade.<br /><em>Clear engagement.</em></h2>
          <p>
            International trade requires more than commercial interest.
            It requires careful communication, appropriate checks and
            attention to the information behind every transaction.
          </p>

          <div className="tl-responsible-points">
            <div><span>01</span><p>Supplier identity and preliminary checks</p></div>
            <div><span>02</span><p>Product information and supporting documentation</p></div>
            <div><span>03</span><p>Independent assessment where appropriate</p></div>
            <div><span>04</span><p>Clear communication between commercial parties</p></div>
          </div>

          <p className="tl-responsible-disclaimer">
            TerraLink's preliminary coordination is not a certification,
            legal opinion, assay, guarantee or substitute for independent
            due diligence by buyers and suppliers.
          </p>
        </div>
      </section>

      <BuyerSourcingForm />
      <SupplierEnquiry />
      <CompanyTransparency />
      <BuyerFAQ />

      <section className="tl-contact" id="contact">
        <div className="tl-contact-inner">
          <div className="tl-contact-heading">
            <span className="tl-overline">LET'S BEGIN A CONVERSATION</span>
            <h2>Your next sourcing connection<br /><em>starts here.</em></h2>
          </div>

          <div className="tl-contact-copy">
            <p>
              Are you an international buyer looking for African gold
              or distinctive artwork, or a supplier seeking commercial
              connections? We welcome your enquiry.
            </p>

            <div className="tl-contact-links">
              <a href="#buyer-enquiry" className="tl-contact-email">Buyer / Sourcing Enquiry <ArrowIcon diagonal /></a>
              <a href="#supplier-enquiry" className="tl-contact-email">Supplier / Artist Enquiry <ArrowIcon diagonal /></a>
            </div>

            <div className="tl-contact-office">
              <span>EMAIL</span>
              <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            </div>

            <div className="tl-contact-office">
              <span>HEAD OFFICE</span>
              <p>Plot 10 Mackenzie Vale Road,<br />Kololo, Kampala, Uganda.</p>
            </div>
          </div>
        </div>

        <div className="tl-contact-bottom">
          <span>AFRICA-FOCUSED.</span>
          <span>INTERNATIONALLY CONNECTED.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </section>
    </main>
  );
}
