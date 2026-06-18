import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/sr-associates-logo.png";
import { company } from "../data/company.js";
import Button from "./Button.jsx";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 10);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 bg-brand-concrete/95 backdrop-blur transition duration-300 ${scrolled ? "shadow-sm" : "border-b border-slate-200"}`}>
      <nav className="container-shell flex h-[82px] items-center justify-between gap-6 md:h-[72px]">
        <NavLink to="/" className="flex items-center" onClick={() => setOpen(false)}>
          <img className="h-[68px] w-44 object-contain object-left md:h-14 md:w-36" src={logo} alt="SR Associates logo" />
        </NavLink>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-extrabold transition hover:text-brand-deep ${isActive ? "text-brand-deep" : "text-brand-charcoal"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button href={`tel:+91${company.phone}`} className="gap-2">
            <Phone size={17} /> Call Now
          </Button>
        </div>

        <button
          type="button"
          className="focus-ring grid h-11 w-11 place-items-center rounded-md border border-slate-200 text-brand-charcoal lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div className={`container-shell overflow-hidden transition-all duration-300 lg:hidden ${open ? "max-h-96 pb-4" : "max-h-0"}`}>
        <div className="rounded-md border border-slate-200 bg-white p-3 shadow-soft">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block rounded-md px-3 py-3 text-sm font-extrabold ${isActive ? "bg-brand-concrete text-brand-deep" : "text-brand-charcoal"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button href={`tel:+91${company.phone}`} className="mt-2 w-full gap-2">
            <Phone size={17} /> Call Now
          </Button>
        </div>
      </div>
    </header>
  );
}
