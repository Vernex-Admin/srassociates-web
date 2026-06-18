import { Link } from "react-router-dom";
import logo from "../assets/sr-associates-logo.png";
import { company } from "../data/company.js";
import { services } from "../data/services.js";

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-slate-300">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-[1.4fr_.8fr_1fr_1.1fr]">
        <div>
          <img className="mb-5 h-16 w-40 rounded-md bg-white object-contain p-1" src={logo} alt="SR Associates logo" />
          <p className="max-w-sm text-sm leading-7">
            SR Associates is an Engineers & Contractors business providing structural rehabilitation, waterproofing,
            fabrication, interior, and renovation services with 35+ years of practical engineering experience.
          </p>
        </div>
        <div>
          <h2 className="mb-4 font-heading text-base font-extrabold text-white">Quick Links</h2>
          <div className="grid gap-2 text-sm">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h2 className="mb-4 font-heading text-base font-extrabold text-white">Services</h2>
          <div className="grid gap-2 text-sm">
            {services.slice(0, 6).map((service) => (
              <Link key={service.title} to={`/contact?service=${encodeURIComponent(service.title)}`}>
                {service.title}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 font-heading text-base font-extrabold text-white">Contact</h2>
          <div className="grid gap-2 text-sm leading-7">
            <a href={`tel:+91${company.phone}`}>{company.phone}</a>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <p>{company.address}</p>
          </div>
        </div>
      </div>
      <div className="container-shell border-t border-white/10 py-5 text-sm text-slate-400">
        Copyright © 2026 SR Associates. All rights reserved.
      </div>
    </footer>
  );
}
