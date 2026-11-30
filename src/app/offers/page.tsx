import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Bell, Sparkles } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { offers } from "@/data/offers";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Special Offers",
  description: "Discover the latest confirmed Salon Vindy beauty offers and promotions.",
};

export default function OffersPage() {
  return (
    <>
      <PageHero eyebrow="A little something extra" title="Beautiful moments, thoughtfully offered." description="This is where we share confirmed Salon Vindy promotions, seasonal beauty moments and special salon updates." image="/assets/young-beautiful-stylish-woman-wedding-dress (1).jpg" imageAlt="Elegant bridal makeup and updo" imagePosition="center 24%" />
      <section className="offers-page section-shell">
        {offers.length ? (
          <div className="offer-grid">
            {offers.map((offer) => (
              <article key={offer.title} className="offer-card">
                {offer.image ? <div className="offer-image"><Image src={offer.image} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" /></div> : null}
                <div><Sparkles /><h2>{offer.title}</h2><p>{offer.description}</p>{offer.terms ? <small>{offer.terms}</small> : null}<ButtonLink href={createWhatsAppUrl(`Hello Salon Vindy, I would like to know more about ${offer.title}.`)} target="_blank" rel="noreferrer">Ask on WhatsApp <ArrowUpRight className="size-4" /></ButtonLink></div>
              </article>
            ))}
          </div>
        ) : (
          <div className="offers-empty">
            <div className="offers-empty-mark"><Bell /></div>
            <p className="eyebrow">Watch this space</p>
            <h2>New Offers<br /><em>Coming Soon</em></h2>
            <p>There are no confirmed promotions to share just yet. We’ll only publish real Salon Vindy offers here—never made-up prices, discounts or expiry dates.</p>
            <ButtonLink href={createWhatsAppUrl("Hello Salon Vindy, please let me know about any current special offers.")} target="_blank" rel="noreferrer">Ask About Current Offers <ArrowUpRight className="size-4" /></ButtonLink>
          </div>
        )}
      </section>
    </>
  );
}
