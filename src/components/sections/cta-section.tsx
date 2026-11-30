import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { createWhatsAppUrl } from "@/lib/whatsapp";

type CtaSectionProps = {
  title?: string;
  description?: string;
};

export function CtaSection({ title = "Ready to Refresh Your Beauty?", description = "Tell us what you have in mind. We’ll help you discover the right Salon Vindy service for your next look or self-care moment." }: CtaSectionProps) {
  return (
    <section className="cta-section">
      <div className="cta-ornament" aria-hidden="true">V</div>
      <p className="eyebrow">Your next beauty moment</p>
      <h2>{title}</h2>
      <p>{description}</p>
      <ButtonLink href={createWhatsAppUrl("Hello Salon Vindy, I would like to make an inquiry.")} variant="light" target="_blank" rel="noreferrer">
        Chat With Us on WhatsApp <ArrowUpRight className="size-4" />
      </ButtonLink>
    </section>
  );
}
