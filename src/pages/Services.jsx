import CTASection from "../components/CTASection.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { services } from "../data/services.js";

export default function Services() {
  return (
    <main>
      <section className="section-pad bg-brand-concrete">
        <div className="container-shell max-w-4xl text-center">
          <p className="eyebrow">Services</p>
          <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight text-brand-charcoal md:text-6xl">
            Structural rehabilitation, waterproofing, fabrication, interiors, and renovation support
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Select a service to send an enquiry. The contact form will preselect the requested service.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} detailed />
          ))}
        </div>
      </section>

      <CTASection />
    </main>
  );
}
