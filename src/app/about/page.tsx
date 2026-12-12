import type { Metadata } from "next";
import { getImageProps } from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";
import { OpenStatus, OpeningHoursList } from "@/components/layout/open-status";
import bookNowBackground from "../../../public/assets/Book now.jpg";
import tabletAboutBackground from "../../../public/assets/about-bg-tablet.jpg";
import mobileAboutBackground from "../../../public/assets/about-bg-mobile.jpg";

export const metadata: Metadata = {
  title: "About & Contact",
  description: "Meet the owner of Salon Vindy, send an enquiry and find our salon contact details.",
};

export default function AboutPage() {
  const {
    props: { srcSet: desktopBgSrcSet },
  } = getImageProps({ src: bookNowBackground, alt: "", fill: true, sizes: "100vw" });
  const {
    props: { srcSet: tabletBgSrcSet },
  } = getImageProps({ src: tabletAboutBackground, alt: "", fill: true, sizes: "100vw" });
  const {
    props: { srcSet: mobileBgSrcSet, ...mobileBgProps },
  } = getImageProps({ src: mobileAboutBackground, alt: "", fill: true, sizes: "100vw", fetchPriority: "high" });

  return (
    <>
      <section className="about-simple about-simple-compact about-book-refresh">
        <picture className="about-simple-picture">
          <source media="(min-width: 901px)" srcSet={desktopBgSrcSet} />
          <source media="(min-width: 641px)" srcSet={tabletBgSrcSet} />
          <source media="(max-width: 640px)" srcSet={mobileBgSrcSet} />
          <img {...mobileBgProps} alt="" className="about-simple-background" aria-hidden="true" />
        </picture>
        <span className="about-simple-overlay" aria-hidden="true" />
        <div className="section-shell about-simple-grid">
          <Reveal className="about-simple-copy">
            <p className="eyebrow">About Salon Vindy</p>
            <h1><span>Friendly beauty care,</span><em>made personal.</em></h1>
            <p>Salon Vindy offers friendly hair, skin, makeup, manicure and pedicure care. We listen to what you want so every visit feels comfortable, personal and confidence-building.</p>
            <ButtonLink href="/services">View Our Services <ArrowUpRight className="size-4" /></ButtonLink>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="inquiry-section">
        <div className="section-shell inquiry-layout">
          <Reveal className="inquiry-column">
            <div className="inquiry-heading">
              <p className="eyebrow">Send an enquiry</p>
              <h2>How can we<br /><em>help you?</em></h2>
              <p>Ask about a service, price or anything you would like to know before visiting the salon.</p>
            </div>

            <div className="about-location-card">
              <div className="about-location-header">
                <div>
                  <p className="eyebrow">Find the salon</p>
                  <h3>Our location</h3>
                </div>
                <ButtonLink
                  href={siteConfig.directionsUrl}
                  variant="outline"
                  target="_blank"
                  rel="noreferrer"
                >
                  Directions <ArrowUpRight className="size-4" />
                </ButtonLink>
              </div>
              {siteConfig.address && <p className="about-location-address">{siteConfig.address}</p>}
              <OpenStatus />
              <OpeningHoursList />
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
            </div>
          </Reveal>

          <Reveal className="inquiry-form-column" delay={0.08}>
            <InquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
