import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ServiceCard({ service, detailed = false }) {
  const { Icon } = service;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4 }}
      className="group relative overflow-hidden rounded-md border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand-blue/50 hover:shadow-soft md:p-6"
    >
      <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-brand-blue to-transparent opacity-80" />
      <div className="mb-4 inline-grid h-11 w-11 place-items-center rounded-md bg-brand-blue/10 text-brand-deep md:mb-5 md:h-12 md:w-12">
        <Icon size={23} strokeWidth={1.9} />
      </div>
      <h3 className="font-heading text-lg font-extrabold leading-snug text-brand-charcoal md:text-xl">{service.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600 md:mt-3 md:text-base md:leading-7">{detailed ? service.description : service.summary}</p>
      <p className={`${detailed ? "block" : "hidden md:block"} mt-4 border-l-2 border-brand-blue pl-3 text-sm font-semibold leading-6 text-slate-600`}>
        {service.useCases}
      </p>
      <Link
        to={`/contact?service=${encodeURIComponent(service.title)}`}
        className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-brand-deep md:mt-6"
      >
        Enquire Now <ArrowRight size={16} className="transition group-hover:translate-x-1" />
      </Link>
    </motion.article>
  );
}
