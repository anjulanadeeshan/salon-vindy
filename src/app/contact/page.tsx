import type { Metadata } from "next";
import { ArrowUpRight, MapPin, MessageCircle, Music2, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { FacebookIcon } from "@/components/icons/facebook-icon";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Call or message Salon Vindy on WhatsApp to ask about our professional hair and beauty services.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="We’d love to hear from you" title="Let’s talk about your next beauty moment." description="Whether you have a service in mind or simply want a little guidance, contact Salon Vindy and tell us how we can help." image="/assets/person-vindy.jpeg" imageAlt="Salon Vindy beauty professional" imagePosition="center 20%" />
      <section className="contact-page section-shell">
        <div className="contact-heading"><p className="eyebrow">Get in touch</p><h2>Choose the way that feels easiest</h2><p>Contact us directly for service information and general enquiries. Online booking is not available through this website.</p></div>
        <div className="contact-cards">
          <article><span><Phone /></span><p>Call Salon Vindy</p><h3>{siteConfig.phoneDisplay}</h3><a href={siteConfig.phoneHref}>Call now <ArrowUpRight /></a></article>
          <article className="contact-card-featured"><span><WhatsAppIcon /></span><p>WhatsApp</p><h3>{siteConfig.whatsappDisplay}</h3><a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">Start a chat <ArrowUpRight /></a></article>
          <article><span><MessageCircle /></span><p>General enquiries</p><h3>We’re happy to help</h3><a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">Send a message <ArrowUpRight /></a></article>
        </div>
      </section>

      <section className="location-section">
        <div className="location-copy"><p className="eyebrow">Find the salon</p><h2>Our location</h2>{siteConfig.address ? <p>{siteConfig.address}</p> : <p>The exact Salon Vindy address has not been added yet. Contact us by phone or WhatsApp for current location details.</p>}<ButtonLink href={siteConfig.whatsappUrl} variant="outline" target="_blank" rel="noreferrer">Ask for Directions <ArrowUpRight className="size-4" /></ButtonLink></div>
        <div className="map-placeholder">
          {siteConfig.mapEmbedUrl ? <iframe src={siteConfig.mapEmbedUrl} title="Salon Vindy map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /> : <><MapPin /><span>Map location coming soon</span><p>Add the confirmed Google Maps embed URL in the site configuration.</p></>}
        </div>
      </section>

      <section className="social-section section-shell">
        <div><p className="eyebrow">Stay connected</p><h2>Follow Salon Vindy</h2></div>
        <div className="social-links">
          {siteConfig.facebookUrl ? <a href={siteConfig.facebookUrl} target="_blank" rel="noreferrer"><FacebookIcon /> Facebook <ArrowUpRight /></a> : <span><FacebookIcon /> Facebook <small>Link coming soon</small></span>}
          {siteConfig.tiktokUrl ? <a href={siteConfig.tiktokUrl} target="_blank" rel="noreferrer"><Music2 /> TikTok <ArrowUpRight /></a> : <span><Music2 /> TikTok <small>Link coming soon</small></span>}
        </div>
      </section>
    </>
  );
}
