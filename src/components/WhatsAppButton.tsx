import { FaWhatsapp } from "react-icons/fa";
import { waLink } from "@/data/site";

export default function WhatsAppButton() {
  return (
    <a href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
      <FaWhatsapp size={28} className="text-white" />
    </a>
  );
}
