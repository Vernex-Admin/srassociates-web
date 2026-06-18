import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFloatingButton from "./components/WhatsAppFloatingButton.jsx";
import ScrollControl from "./components/ScrollControl.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";

const titles = {
  "/": "SR Associates | Engineers & Contractors in Chengalpattu",
  "/about": "About SR Associates | 35+ Years Engineering Experience",
  "/services": "SR Associates Services | Structural Rehabilitation, Waterproofing & Renovation",
  "/contact": "Contact SR Associates | Engineering & Contracting Services",
};

function PageEffects() {
  const location = useLocation();

  useEffect(() => {
    document.title = titles[location.pathname] || titles["/"];
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-brand-black">
      <PageEffects />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
      <ScrollControl />
      <WhatsAppFloatingButton />
    </div>
  );
}
