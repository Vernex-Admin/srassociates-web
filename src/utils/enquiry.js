import emailjs from "@emailjs/browser";
import { company } from "../data/company.js";

export function buildWhatsAppMessage(formData) {
  return [
    "New Website Enquiry - SR Associates",
    `Name: ${formData.name}`,
    `Phone: ${formData.phone}`,
    `Service Required: ${formData.service}`,
    `Location: ${formData.location}`,
    `Message: ${formData.message}`,
  ].join("\n");
}

export function openWhatsAppEnquiry(formData) {
  const text = encodeURIComponent(buildWhatsAppMessage(formData));
  const url = `https://wa.me/${company.whatsappNumber}?text=${text}`;
  window.open(url, "_blank", "noopener,noreferrer");
  return url;
}

export async function sendEmailEnquiry(formData) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const clientEmail = import.meta.env.VITE_CLIENT_EMAIL || company.email;

  if (!serviceId || !templateId || !publicKey) {
    return { skipped: true, message: "Email notification is not configured yet." };
  }

  return emailjs.send(
    serviceId,
    templateId,
    {
      to_email: clientEmail,
      name: formData.name,
      phone: formData.phone,
      service: formData.service,
      location: formData.location,
      message: formData.message,
    },
    { publicKey },
  );

  // Future backend-ready integration:
  // POST /api/enquiry
  // A backend can later send WhatsApp Business Cloud API template messages
  // and email notifications through Nodemailer without exposing secrets.
}
