import { FaWhatsapp } from "react-icons/fa";
import { LuClock, LuPhone } from "react-icons/lu";
import { umamiEvents } from "@/config/umami";
import { whatsappUrl } from "@/lib/whatsapp";
import companyData from "@/data/company.json";

// +254781289226 -> +254 781 289 226
const formatPhone = (phone: string) =>
  phone.replace(/^(\+\d{3})(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3 $4");

const linkClass =
  "flex h-9 items-center gap-1.5 transition-colors hover:text-gold-on-dark focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold-on-dark";

export function TopBar() {
  const { phone } = companyData.company.contact;

  return (
    <div className="h-9 bg-forest text-xs text-cream">
      <div className="container mx-auto flex h-full items-center justify-center gap-6 px-4 sm:justify-between md:px-8">
        <div className="flex items-center gap-5">
          <a
            href={`tel:${phone}`}
            className={linkClass}
            data-umami-event={umamiEvents.PHONE_CLICK}
            data-umami-event-contact_type="phone"
          >
            <LuPhone className="size-3.5 text-gold-on-dark" aria-hidden="true" />
            {formatPhone(phone)}
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
            data-umami-event={umamiEvents.WHATSAPP_CLICK}
            data-umami-event-contact_type="whatsapp"
          >
            <FaWhatsapp className="size-3.5 text-gold-on-dark" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
        <p className="hidden items-center gap-1.5 sm:flex">
          <LuClock className="size-3.5 text-gold-on-dark" aria-hidden="true" />
          Open daily, 7:00 AM – 10:00 PM
        </p>
      </div>
    </div>
  );
}
