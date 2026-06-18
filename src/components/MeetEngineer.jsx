import { ClipboardCheck, HardHat, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import Button from "./Button.jsx";
import logo from "../assets/sr-associates-logo.png";
import portrait from "../assets/sp-sivakumar.png";

export default function MeetEngineer({ compact = false }) {
  return (
    <section className={`section-pad ${compact ? "bg-white" : "bg-brand-concrete"}`}>
      <div className="container-shell grid items-center gap-6 md:gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-md border border-slate-200 bg-white p-5 shadow-soft md:p-8"
        >
          <div className="absolute left-0 top-8 h-24 w-1 bg-brand-blue" />
          <div className="grid gap-4 sm:grid-cols-[.9fr_1.1fr]">
            <img
              className="aspect-[4/3.4] w-full rounded object-cover object-[center_18%] sm:aspect-[4/5]"
              src={portrait}
              alt="Mr. S.P. Siva Kumar"
            />
            <div className="flex flex-col justify-between rounded-md bg-brand-charcoal p-5 text-white">
              <img className="h-16 w-32 rounded bg-white object-contain p-1" src={logo} alt="SR Associates logo" />
              <div className="mt-5">
                <p className="font-heading text-5xl font-extrabold">35+</p>
                <p className="mt-1 text-base font-extrabold">Years Practical Experience</p>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  Practical engineering guidance for site inspection, repair planning, waterproofing, fabrication, and renovation needs.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <p className="eyebrow">Meet the Lead Engineer</p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-brand-charcoal md:text-5xl">
            Meet Mr. S.P. Siva Kumar
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600 md:mt-5 md:text-lg md:leading-8">
            A 60-year-old engineering professional with 35+ years of practical experience in structural rehabilitation,
            waterproofing, guniting, soil nailing, sand blasting, fabrication, interior work, and renovation services.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3 md:mt-7">
            {[
              ["35+ Years Experience", ShieldCheck],
              ["Site Inspection Led Approach", ClipboardCheck],
              ["Practical Engineering Guidance", HardHat],
            ].map(([label, Icon]) => (
              <div key={label} className="rounded-md border border-slate-200 bg-white p-3 md:p-4">
                <Icon className="mb-3 text-brand-deep" size={22} />
                <p className="text-sm font-extrabold leading-5 text-brand-charcoal">{label}</p>
              </div>
            ))}
          </div>
          <Button to="/contact" variant="blue" className="mt-6 md:mt-8">
            Discuss Your Site Requirement
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
