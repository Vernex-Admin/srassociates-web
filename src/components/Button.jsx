import { Link } from "react-router-dom";

const styles = {
  red: "bg-brand-red text-white shadow-lg shadow-red-900/10 hover:bg-red-700",
  blue: "bg-brand-deep text-white shadow-lg shadow-cyan-900/10 hover:bg-brand-blue",
  light: "bg-white text-brand-charcoal hover:bg-brand-concrete",
  outline:
    "border border-slate-300 bg-white text-brand-charcoal hover:border-brand-blue hover:text-brand-deep",
};

export default function Button({ children, to, href, variant = "red", className = "", ...props }) {
  const classNames = `focus-ring inline-flex min-h-11 items-center justify-center rounded-md px-4 py-2.5 text-sm font-extrabold transition duration-200 hover:-translate-y-0.5 md:px-5 md:py-3 ${styles[variant]} ${className}`;

  if (to) {
    return (
      <Link className={classNames} to={to} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a className={classNames} href={href} {...props}>
      {children}
    </a>
  );
}
