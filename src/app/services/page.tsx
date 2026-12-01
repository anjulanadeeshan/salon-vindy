import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { formatStartingPrice, serviceStartingPrices } from "@/data/service-prices";
import { services } from "@/data/services";
import { createWhatsAppUrl, serviceInquiryMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Our Services & Prices",
  description: "Explore Salon Vindy hair, facial, beauty, bridal makeup, manicure and pedicure services.",
};

export default function ServicesPage() {
  return (
    <section className="price-preview price-preview-services" aria-labelledby="services-price-title">
      <div className="section-shell">
        <div className="price-preview-heading">
          <div>
            <p className="eyebrow">Services &amp; prices</p>
            <h1 id="services-price-title">Plan before<br /><em>you visit.</em></h1>
          </div>
          <div className="price-preview-intro">
            <p>See all our services in one place. These are approximate starting prices. Message us to confirm the final price for your needs.</p>
          </div>
        </div>

        <div className="price-preview-grid">
          {services.map((service, index) => {
            const startingPrice = formatStartingPrice(serviceStartingPrices[service.name]);

            return (
              <Reveal key={service.name} className="price-preview-item" delay={(index % 6) * 0.035}>
                <a
                  href={createWhatsAppUrl(serviceInquiryMessage(service.name))}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Ask about ${service.name} on WhatsApp`}
                >
                  <span className="price-preview-category">{service.category}</span>
                  <strong>{service.name}</strong>
                  <span className={startingPrice ? "price-preview-value" : "price-preview-value price-preview-value-pending"}>
                    {startingPrice ?? "Ask for price"}
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
        <p className="price-preview-note">Temporary estimated prices only. Final prices can depend on the service and your needs. Please confirm with Salon Vindy before your visit.</p>
      </div>
    </section>
  );
}
