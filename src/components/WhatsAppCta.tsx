import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { umamiEvents } from "@/config/umami";
import { whatsappUrl } from "@/lib/whatsapp";

type ButtonProps = React.ComponentProps<typeof Button>;

interface WhatsAppCtaProps {
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  message?: string;
}

export function WhatsAppCta({
  variant = "hero-outline",
  size = "xl",
  className,
  message,
}: WhatsAppCtaProps) {
  return (
    <Button variant={variant} size={size} className={className} asChild>
      <a
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        data-umami-event={umamiEvents.WHATSAPP_CLICK}
        data-umami-event-contact_type="whatsapp"
      >
        <FaWhatsapp />
        Chat on WhatsApp
      </a>
    </Button>
  );
}
