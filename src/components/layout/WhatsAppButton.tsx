import { FaWhatsapp } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-2 right-2 z-40",
        "flex items-center gap-3 p-3",
        "rounded-full",
        "shadow-large hover:shadow-glow",
        "transition-all duration-300 hover:scale-105",
        "group",
      )}
      aria-label="Chat on WhatsApp"
    >
      <span className="flex size-12 md:size-16 items-center justify-center rounded-full bg-[#25D366] text-white">
        <FaWhatsapp className="size-7 md:size-9" aria-hidden="true" />
      </span>
    </a>
  );
}
