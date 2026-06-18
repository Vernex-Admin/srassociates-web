import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Loader2, Send } from "lucide-react";
import { company } from "../data/company.js";
import { services } from "../data/services.js";
import { openWhatsAppEnquiry, sendEmailEnquiry } from "../utils/enquiry.js";

const initialForm = {
  name: "",
  phone: "",
  service: "",
  location: "",
  message: "",
};

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get("service") || "";
  const serviceOptions = useMemo(() => [...services.map((service) => service.title), "General Enquiry"], []);
  const [formData, setFormData] = useState({ ...initialForm, service: requestedService });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (requestedService) {
      setFormData((current) => ({ ...current, service: requestedService }));
    }
  }, [requestedService]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const submitForm = async (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });
    setLoading(true);

    try {
      openWhatsAppEnquiry(formData);
      const emailResult = await sendEmailEnquiry(formData);

      if (emailResult?.skipped) {
        setStatus({
          type: "info",
          message: "WhatsApp enquiry opened. Email notification can be enabled after setup.",
        });
      } else {
        setStatus({
          type: "success",
          message: "WhatsApp enquiry opened and email notification was sent.",
        });
      }

      setFormData({ ...initialForm, service: requestedService });
    } catch (error) {
      setStatus({
        type: "error",
        message: "WhatsApp enquiry opened, but email notification could not be sent. Please call directly if urgent.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submitForm} className="rounded-md border border-slate-200 bg-white p-5 shadow-soft sm:p-6 lg:p-8">
      <h2 className="font-heading text-2xl font-extrabold text-brand-charcoal">Send an enquiry</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Submit opens a prefilled WhatsApp message to {company.phone}. Email notification works when EmailJS is configured.
      </p>

      <div className="mt-5 grid gap-3.5 sm:gap-4">
        <label className="grid gap-2 text-sm font-bold text-brand-charcoal">
          Name
          <input className="focus-ring h-11 rounded-md border border-slate-300 px-4 text-sm font-medium sm:h-12 sm:text-base" name="name" value={formData.name} onChange={updateField} required />
        </label>
        <label className="grid gap-2 text-sm font-bold text-brand-charcoal">
          Phone Number
          <input className="focus-ring h-11 rounded-md border border-slate-300 px-4 text-sm font-medium sm:h-12 sm:text-base" name="phone" value={formData.phone} onChange={updateField} required pattern="[0-9+ ]{7,15}" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-brand-charcoal">
          Service Required
          <select className="focus-ring h-11 rounded-md border border-slate-300 px-4 text-sm font-medium sm:h-12 sm:text-base" name="service" value={formData.service} onChange={updateField} required>
            <option value="">Select a service</option>
            {serviceOptions.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold text-brand-charcoal">
          Location
          <input className="focus-ring h-11 rounded-md border border-slate-300 px-4 text-sm font-medium sm:h-12 sm:text-base" name="location" value={formData.location} onChange={updateField} required />
        </label>
        <label className="grid gap-2 text-sm font-bold text-brand-charcoal">
          Tell us about your site requirement
          <textarea
            rows={3}
            placeholder="Briefly describe the work needed, site issue, location, or preferred call time."
            className="focus-ring min-h-[96px] rounded-md border border-slate-300 px-4 py-3 text-sm font-medium sm:min-h-[120px] sm:text-base"
            name="message"
            value={formData.message}
            onChange={updateField}
            required
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="focus-ring mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-brand-red px-5 py-3 text-sm font-extrabold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
        {loading ? "Submitting..." : "Submit Enquiry"}
      </button>

      {status.message ? (
        <p className={`mt-3 rounded-xl border p-4 text-sm font-medium ${status.type === "error" ? "border-red-100 bg-red-50 text-red-800" : "border-sky-100 bg-sky-50 text-sky-800"}`}>
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
