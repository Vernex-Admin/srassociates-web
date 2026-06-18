import SectionHeader from "./SectionHeader.jsx";

const steps = [
  ["01", "Site Inspection", "Inspection", "Understanding the location, visible issues, usage, and practical constraints."],
  ["02", "Problem Assessment", "Assessment", "Reviewing the repair, leakage, surface, soil, or renovation requirement clearly."],
  ["03", "Technical Solution Planning", "Planning", "Suggesting a practical method suited to the site condition and work scope."],
  ["04", "Execution & Final Check", "Execution", "Carrying out the work with careful handling and reviewing the finished result."],
];

export default function ProcessTimeline() {
  return (
    <section className="section-pad bg-brand-charcoal text-white">
      <div className="container-shell">
        <SectionHeader eyebrow="Work Process" title="A clear path from inspection to final check" text="Every site starts with understanding the actual condition before planning and execution." />
        <div className="relative mt-8 grid gap-4 md:mt-14 md:grid-cols-4 md:gap-6">
          <div className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-white/20 md:block" />
          {steps.map(([number, title, mobileTitle, text]) => (
            <div key={number} className="relative rounded-md border border-white/10 bg-white/[0.04] p-5 md:p-6">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-full border border-cyan-200/30 bg-brand-deep text-xs font-extrabold text-white md:mb-5 md:h-14 md:w-14 md:text-sm">
                {number}
              </div>
              <h3 className="font-heading text-lg font-extrabold md:text-xl"><span className="md:hidden">{mobileTitle}</span><span className="hidden md:inline">{title}</span></h3>
              <p className="mt-2 text-sm leading-6 text-slate-300 md:mt-3 md:leading-7">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
