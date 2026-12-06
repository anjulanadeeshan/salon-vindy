import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Bell, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { offers } from "@/data/offers";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import offersHeroBackground from "../../../public/assets/Emerald Bridal Spa Elegance.png";
import priceListImage from "../../../public/assets/service price list.jpeg";

export const metadata: Metadata = {
  title: "Special Offers",
  description: "Discover the latest confirmed Salon Vindy beauty offers and promotions.",
};

export default function OffersPage() {
  return (
    <>
      <section className="about-simple about-simple-compact offers-hero">
        <Image
          src={offersHeroBackground}
          alt=""
          fill
          priority
          sizes="100vw"
          className="about-simple-background offers-hero-background"
          aria-hidden="true"
        />
        <span className="about-simple-overlay" aria-hidden="true" />
        <div className="section-shell about-simple-grid">
          <Reveal className="about-simple-copy">
            <p className="eyebrow">Special offers</p>
            <h1><span>Beautiful moments,</span><em>thoughtfully offered.</em></h1>
            <p>Explore our confirmed Salon Vindy promotions and seasonal beauty offers. Message us on WhatsApp to book or ask for more details.</p>
          </Reveal>
        </div>
      </section>

      <section className="offers-page section-shell">
        <div className="offer-grid">
          <article className="offer-card">
            <a className="offer-image offer-price-image" href="/assets/service%20price%20list.jpeg" target="_blank" rel="noreferrer" aria-label="Open the full Salon Vindy price list">
              <Image src={priceListImage} alt="Salon Vindy services price list" fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw" />
            </a>
            <div>
              <p className="eyebrow">Salon Vindy services</p>
              <h2>Services &amp; prices</h2>
              <p>Explore our current service prices and find the care that is right for you.</p>
              <ButtonLink href="/services" variant="text">View services &amp; prices <ArrowUpRight className="size-4" /></ButtonLink>
            </div>
          </article>
            {offers.map((offer) => (
              <article key={offer.title} className="offer-card">
                {offer.image ? <div className="offer-image"><Image src={offer.image} alt={offer.title} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw" /></div> : null}
                <div>
                  <Sparkles aria-hidden="true" />
                  <h2>{offer.title}</h2>
                  <p>{offer.description}</p>
                  {offer.terms ? <small>{offer.terms}</small> : null}
                  <ButtonLink href={createWhatsAppUrl(`Hello Salon Vindy, I would like to know more about ${offer.title}.`)} target="_blank" rel="noreferrer">
                    Ask on WhatsApp <ArrowUpRight className="size-4" />
                  </ButtonLink>
                </div>
              </article>
            ))}
        </div>
        {!offers.length && (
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
