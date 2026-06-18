import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Button from "../components/Button.jsx";
import ContactForm from "../components/ContactForm.jsx";
import { company } from "../data/company.js";

export default function Contact() {
  const waText = encodeURIComponent("Hello SR Associates, I would like to discuss a site requirement.");

  return (
    <main>
      <section className="bg-brand-concrete py-10 md:py-24">
        <div className="container-shell max-w-4xl text-center">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-brand-charcoal sm:text-4xl md:mt-4 md:text-6xl">
            Contact SR Associates for engineering and contracting enquiries
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600 md:mt-5 md:text-lg md:leading-8">
            Share your site requirement for structural repair, waterproofing, fabrication, interior, renovation, or general contracting work.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid items-start gap-5 lg:grid-cols-[.82fr_1.18fr] lg:gap-8">
          <div className="order-2 rounded-md border border-slate-200 bg-white p-5 shadow-soft sm:p-6 lg:order-1 lg:p-8">
            <h2 className="font-heading text-3xl font-extrabold text-brand-charcoal">Get in touch</h2>
            <p className="mt-3 leading-7 text-slate-600">
              For faster response, call directly or send a WhatsApp enquiry with your service need and location.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 md:mt-6">
              <Button href={`tel:+91${company.phone}`}>Click to Call</Button>
              <Button href={`https://wa.me/${company.whatsappNumber}?text=${waText}`} target="_blank" rel="noopener noreferrer" variant="blue">
                Direct WhatsApp
              </Button>
            </div>
            <div className="mt-5 grid gap-3 md:mt-7 md:gap-4">
              <a className="flex gap-3 rounded-md border border-slate-200 p-3 transition hover:border-brand-blue md:gap-4 md:p-4" href={`tel:+91${company.phone}`}>
                <Phone className="shrink-0 text-brand-deep" size={22} />
                <span><strong className="block text-brand-charcoal">Phone</strong>{company.phone}</span>
              </a>
              <a className="flex gap-3 rounded-md border border-slate-200 p-3 transition hover:border-brand-blue md:gap-4 md:p-4" href={`https://wa.me/${company.whatsappNumber}?text=${waText}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="shrink-0 text-brand-deep" size={22} />
                <span><strong className="block text-brand-charcoal">WhatsApp</strong>{company.phone}</span>
              </a>
              <a className="flex gap-3 rounded-md border border-slate-200 p-3 transition hover:border-brand-blue md:gap-4 md:p-4" href={`mailto:${company.email}`}>
                <Mail className="shrink-0 text-brand-deep" size={22} />
                <span><strong className="block text-brand-charcoal">Email</strong>{company.email}</span>
              </a>
              <div className="flex gap-3 rounded-md border border-slate-200 p-3 md:gap-4 md:p-4">
                <MapPin className="shrink-0 text-brand-deep" size={22} />
                <span><strong className="block text-brand-charcoal">Address</strong>{company.address}</span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="bg-brand-concrete py-8 md:py-12">
        <div className="container-shell overflow-hidden rounded-md border border-slate-200 bg-white shadow-soft">
          <iframe
            title="Map location for SR Associates"
            className="h-[300px] w-full md:h-[390px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=No.96%20Senthil%20Nagar%2C%20Chellpuniyam%2C%20Chengalpattu%20603209&output=embed"
          />
        </div>
      </section>
    </main>
  );
}
