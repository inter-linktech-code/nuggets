
import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Gold from "./pages/Gold";
import ArtsCrafts from "./pages/ArtsCrafts";
import About from "./pages/About";
import Contact from "./pages/Contact";

import "./App.css";

function App() {
  useEffect(() => {
    document.title =
      "TerraLink Sourcing & Trade Ltd | Connecting Africa to the World";

    const description =
      "TerraLink Sourcing & Trade Ltd connects African gold, precious stones, authentic art and traditional craftsmanship with international commercial markets.";

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }

    metaDescription.content = description;
  }, []);

  return (
    <>
      <Preloader />
      <CustomCursor />
      <ScrollToTop />

      <div className="app-shell">
        <Navbar />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gold" element={<Gold />} />
            <Route path="/arts-crafts" element={<ArtsCrafts />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;
