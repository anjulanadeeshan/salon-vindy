import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { createWhatsAppUrl } from "@/lib/whatsapp";

type CtaSectionProps = {
  title?: string;
  description?: string;
};

export function CtaSection({ title = "Ready for Your Next Salon Visit?", description = "Tell us what service you need. We can answer your questions and help you choose on WhatsApp." }: CtaSectionProps) {
  return (
    <section className="cta-section" id="newsletter">
      <div className="cta-ornament" aria-hidden="true">V</div>
      <p className="eyebrow">Need help?</p>
      <h2>{title}</h2>
      <p>{description}</p>
      <ButtonLink href={createWhatsAppUrl("Hello Salon Vindy, I would like to make an inquiry.")} variant="primary" target="_blank" rel="noreferrer">
        Chat on WhatsApp <ArrowUpRight className="size-4" />
      </ButtonLink>
    </section>
  );
}
