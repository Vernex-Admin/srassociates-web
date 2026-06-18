import { CheckCircle2 } from "lucide-react";
import CTASection from "../components/CTASection.jsx";
import MeetEngineer from "../components/MeetEngineer.jsx";
import SectionHeader from "../components/SectionHeader.jsx";

const values = [
  "Safety",
  "Durability",
  "Quality workmanship",
  "Practical engineering approach",
  "Clear communication",
  "Reliable execution",
];

export default function About() {
  return (
    <main>
      <section className="section-pad bg-brand-concrete">
        <div className="container-shell max-w-4xl text-center">
          <p className="eyebrow">About SR Associates</p>
          <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight text-brand-charcoal md:text-6xl">
            Engineering Solutions Built on Strength, Safety, and Trust
          </h1>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[.95fr_1.05fr]">
          <SectionHeader align="left" eyebrow="Company Overview" title="Practical site-based solutions for engineering and contracting work" />
          <div className="space-y-5 text-lg leading-8 text-slate-600">
            <p>
              SR Associates is an Engineers & Contractors business led by Mr. S.P. Siva Kumar, focused on practical
              site-based solutions for structural rehabilitation, waterproofing, guniting, soil nailing, sand blasting,
              fabrication, interior work, and renovation services.
            </p>
            <p>
              The company works with a simple principle: inspect the condition, explain the practical options, and carry
              out the agreed work with reliable handling.
            </p>
          </div>
        </div>
      </section>

      <MeetEngineer compact />

      <section className="section-pad bg-brand-concrete">
        <div className="container-shell">
          <SectionHeader eyebrow="Values" title="Principles that guide site work" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <div key={value} className="flex items-center gap-3 rounded-md border border-slate-200 bg-white p-5 shadow-sm">
                <CheckCircle2 className="text-brand-deep" size={22} />
                <p className="font-extrabold text-brand-charcoal">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
