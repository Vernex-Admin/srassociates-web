import { MessageCircle, Phone } from "lucide-react";
import { company } from "../data/company.js";
import Button from "./Button.jsx";

export default function CTASection() {
  const text = encodeURIComponent("Hello SR Associates, I need guidance for repair, waterproofing, or renovation work.");

  return (
    <section className="bg-brand-deep py-10 text-white md:py-14">
      <div className="container-shell grid items-center gap-6 md:grid-cols-[1.5fr_.8fr] md:gap-8">
        <div>
          <h2 className="font-heading text-2xl font-extrabold leading-tight md:text-4xl">
            Need expert help for repair, waterproofing, or renovation work?
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-cyan-50">
            Share your site requirement with SR Associates and get practical guidance from an experienced engineering professional.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
          <Button href={`tel:+91${company.phone}`} className="gap-2">
            <Phone size={18} /> Call Now
          </Button>
          <Button href={`https://wa.me/${company.whatsappNumber}?text=${text}`} target="_blank" rel="noopener noreferrer" variant="light" className="gap-2">
            <MessageCircle size={18} /> WhatsApp Enquiry
          </Button>
        </div>
      </div>
    </section>
  );
}
