import { ArrowRight, BadgeCheck, Building2, MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import logo from "../assets/sr-associates-logo.png";
import Button from "../components/Button.jsx";
import CTASection from "../components/CTASection.jsx";
import MeetEngineer from "../components/MeetEngineer.jsx";
import ProcessTimeline from "../components/ProcessTimeline.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { company } from "../data/company.js";
import { services } from "../data/services.js";

const trustPoints = [
  "35+ Years Site Experience",
  "Structural Repair & Waterproofing",
  "Renovation & Fabrication Support",
  "Chengalpattu Based Service",
];

const whyChoose = [
  "35+ years of practical engineering experience",
  "Site-focused inspection and solution approach",
  "Structural repair and waterproofing expertise",
  "Residential, commercial, and industrial service capability",
  "Clear communication and reliable project handling",
  "Practical execution based on real site conditions",
];

export default function Home() {
  const waText = encodeURIComponent("Hello SR Associates, I would like to send a website enquiry.");

  return (
    <main>
      <section className="relative overflow-hidden bg-brand-concrete">
        <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(135deg,rgba(0,139,184,.12)_1px,transparent_1px)] [background-size:34px_34px]" />
        <div className="container-shell relative grid items-center gap-8 pb-12 pt-10 md:min-h-[690px] md:gap-10 md:py-16 lg:grid-cols-[1.08fr_.92fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <p className="eyebrow">Engineers & Contractors</p>
            <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold leading-[1.08] text-brand-charcoal sm:text-4xl md:mt-4 md:text-6xl">
              Practical Engineering & Contracting Solutions for Stronger, Safer Structures
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 md:mt-6 md:text-lg md:leading-8">
              SR Associates provides structural rehabilitation, waterproofing, soil nailing, sand blasting, fabrication,
              interior work, and renovation solutions backed by 35+ years of practical site experience.
            </p>
            <div className="mt-6 grid gap-3 sm:flex md:mt-8">
              <Button href={`tel:+91${company.phone}`} className="gap-2 sm:w-auto">
                <Phone size={18} /> Call Now
              </Button>
              <Button href={`https://wa.me/${company.whatsappNumber}?text=${waText}`} target="_blank" rel="noopener noreferrer" variant="outline" className="gap-2 sm:w-auto">
                <MessageCircle size={18} /> Send WhatsApp Enquiry
              </Button>
            </div>
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2 md:mt-8 md:gap-3">
              {trustPoints.map((point, index) => (
                <div key={point} className={`${index > 2 ? "hidden md:flex" : "flex"} items-center gap-3 text-sm font-extrabold text-brand-charcoal`}>
                  <BadgeCheck className="text-brand-deep" size={18} /> {point}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, duration: 0.55 }} className="relative">
            <div className="rounded-md border border-slate-200 bg-white p-3 shadow-lift md:p-4">
              <div className="rounded-md bg-white p-5 md:p-8">
                <div className="rounded-md bg-brand-concrete p-5">
                  <img className="mx-auto h-28 w-56 object-contain md:h-36 md:w-72" src={logo} alt="SR Associates logo" />
                </div>
                <div className="mt-5 rounded-md bg-brand-charcoal p-5 text-white md:p-6">
                  <p className="font-heading text-5xl font-extrabold text-white md:text-6xl">35+</p>
                  <p className="mt-1 text-base font-extrabold text-cyan-50">Years Practical Experience</p>
                  <p className="mt-4 text-sm leading-6 text-slate-300 md:text-base md:leading-7">
                    Site inspection-led guidance for structural repair, waterproofing, fabrication, interiors, and renovation.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-4 md:py-5">
        <div className="container-shell flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-extrabold text-brand-charcoal sm:text-sm md:gap-x-8 md:gap-y-3">
          {["Structural Rehabilitation", "Waterproofing", "Soil Nailing", "Fabrication", "Renovation"].map((item) => (
            <span key={item} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />{item}</span>
          ))}
        </div>
      </section>

      <MeetEngineer />

      <section className="section-pad bg-brand-concrete">
        <div className="container-shell">
          <SectionHeader eyebrow="Core Services" title="Services handled by SR Associates" text="For details and common use cases, visit the full services page." />
          <div className="mt-8 grid grid-cols-1 gap-3 min-[390px]:grid-cols-2 md:mt-12 md:gap-4 lg:grid-cols-4">
            {services.map((service) => {
              const { Icon } = service;

              return (
                <Link
                  key={service.title}
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="group flex items-center gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-soft"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-brand-blue/10 text-brand-deep">
                    <Icon size={21} />
                  </span>
                  <span className="font-heading text-base font-extrabold leading-snug text-brand-charcoal">{service.title}</span>
                </Link>
              );
            })}
          </div>
          <div className="mt-8 text-center">
            <Button to="/services" variant="blue" className="gap-2">
              Know More About Services <ArrowRight size={17} />
            </Button>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-8 md:gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <SectionHeader align="left" eyebrow="Why Choose SR Associates" title="Clear, experienced guidance before execution begins" text="The focus is on understanding the site, communicating clearly, and choosing a practical work approach." />
          <div className="grid gap-4 sm:grid-cols-2">
            {whyChoose.map((point, index) => (
              <div key={point} className={`${index > 3 ? "hidden md:block" : "block"} rounded-md border border-slate-200 bg-white p-5 shadow-sm`}>
                <Building2 className="mb-4 text-brand-deep" size={23} />
                <p className="font-bold leading-6 text-brand-charcoal">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimeline />

      <CTASection />
    </main>
  );
}
