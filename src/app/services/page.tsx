import { Suspense } from "react";
import type { Metadata } from "next";
import { ServicesPriceGrid } from "@/components/services/services-price-grid";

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
            <p>See all our services in one place. These are approximate starting prices. Click any service to see what is included, or message us to confirm the final price.</p>
          </div>
        </div>

        <Suspense fallback={null}>
          <ServicesPriceGrid />
        </Suspense>
        <p className="price-preview-note">Temporary estimated prices only. Final prices can depend on the service and your needs. Please confirm with Salon Vindy before your visit.</p>
      </div>
    </section>
  );
}
