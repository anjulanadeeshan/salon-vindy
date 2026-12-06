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
            <p>See our services and prices in one place. Select a service for more details or message us with a question.</p>
          </div>
        </div>

        <Suspense fallback={null}>
          <ServicesPriceGrid />
        </Suspense>
        <p className="price-preview-note">Chemical hair treatment prices depend on hair length and volume. Saree or outfit draping costs extra. Please contact us for details.</p>
      </div>
    </section>
  );
}
