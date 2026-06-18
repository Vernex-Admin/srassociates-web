import { MessageCircle } from "lucide-react";
import { company } from "../data/company.js";

export default function WhatsAppFloatingButton() {
  const message = encodeURIComponent("Hello SR Associates, I would like to discuss a site requirement.");

  return (
    <a
      href={`https://wa.me/${company.whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="focus-ring fixed bottom-[18px] right-[18px] z-40 grid h-[52px] w-[52px] place-items-center rounded-full bg-[#128C7E] text-white shadow-lift transition hover:-translate-y-1 md:bottom-5 md:right-5 md:h-14 md:w-14"
      aria-label="Send WhatsApp enquiry"
    >
      <MessageCircle size={24} />
    </a>
  );
}
