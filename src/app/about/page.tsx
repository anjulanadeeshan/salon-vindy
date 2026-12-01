import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import ownerImage from "../../../public/assets/person-vindy-removebg-preview.png";

export const metadata: Metadata = {
  title: "About & Contact",
  description: "Meet the owner of Salon Vindy, send an enquiry and find our salon contact details.",
};

export default function AboutPage() {
  return (
    <>
      <section className="about-simple about-simple-compact">
        <div className="section-shell about-simple-grid">
          <Reveal className="about-simple-copy">
            <p className="eyebrow">About Salon Vindy</p>
            <h1><span>Friendly beauty care,</span><em>made personal.</em></h1>
            <p>Salon Vindy offers friendly hair, skin, makeup, manicure and pedicure care. We listen to what you want so every visit feels comfortable, personal and confidence-building.</p>
            <ButtonLink href="/services">View Our Services <ArrowUpRight className="size-4" /></ButtonLink>
          </Reveal>

          <Reveal className="about-owner" delay={0.1}>
            <span className="about-owner-arch" aria-hidden="true" />
            <div className="about-owner-image">
              <Image src={ownerImage} alt="Owner of Salon Vindy in salon uniform" fill priority sizes="(max-width: 700px) 82vw, 40vw" />
            </div>
            <p><span>Salon Vindy</span>The person behind your care</p>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="inquiry-section">
        <div className="section-shell inquiry-layout">
          <Reveal className="inquiry-heading">
            <p className="eyebrow">Send an enquiry</p>
            <h2>How can we<br /><em>help you?</em></h2>
            <p>Ask about a service, price or anything you would like to know before visiting the salon.</p>
          </Reveal>
          <Reveal delay={0.08}><InquiryForm /></Reveal>
        </div>
      </section>

      <section className="about-location">
        <div className="about-location-copy">
          <p className="eyebrow">Find the salon</p>
          <h2>Our location</h2>
          {siteConfig.address
            ? <p>{siteConfig.address}</p>
            : <p>The confirmed salon address has not been added yet. Message us on WhatsApp for the current location.</p>}
          <ButtonLink
            href={createWhatsAppUrl("Hello Salon Vindy, could you please send me your current Google Maps location?")}
            variant="outline"
            target="_blank"
            rel="noreferrer"
          >
            Ask for Location <ArrowUpRight className="size-4" />
          </ButtonLink>
        </div>
        <div className="about-map">
          {siteConfig.mapEmbedUrl ? (
            <iframe
              src={siteConfig.mapEmbedUrl}
              title="Salon Vindy location on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="about-map-empty">
              <MapPin aria-hidden="true" />
              <strong>Google Maps location coming soon</strong>
              <p>Add the confirmed Google Maps embed link to show the salon here.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
