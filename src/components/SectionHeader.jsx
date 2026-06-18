import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, text, align = "center" }) {
  const centered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45 }}
      className={`${centered ? "mx-auto text-center" : ""} max-w-3xl`}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-brand-charcoal md:text-5xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-base leading-8 text-slate-600 md:text-lg">{text}</p> : null}
    </motion.div>
  );
}
