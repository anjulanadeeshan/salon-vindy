import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

export function FloatingWhatsApp() {
  return (
    <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer" className="floating-whatsapp" aria-label="Chat with Salon Vindy on WhatsApp">
      <span>Chat with us</span>
      <WhatsAppIcon className="size-6" />
    </a>
  );
}
