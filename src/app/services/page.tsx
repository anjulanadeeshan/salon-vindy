import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import { ServiceCategory } from "@/components/services/service-category";
import { serviceCategories } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Explore Salon Vindy hair, facial, beauty, bridal makeup, manicure and pedicure services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="The Salon Vindy service edit" title="Professional care, beautifully personal." description="Explore hair, skin, beauty and nail services delivered with careful attention to your preferences and your ideal finish." image="/assets/landing-image.jpg" imageAlt="Editorial portrait with glossy styled curls" imagePosition="center 25%" />
      <div className="services-index"><p>Explore our care</p>{serviceCategories.map((category, index) => <a key={category.name} href={`#service-category-${index + 1}`}><span>0{index + 1}</span>{category.name}</a>)}</div>
      <div className="services-page-shell">
        {serviceCategories.map((category, index) => (
          <div id={`service-category-${index + 1}`} key={category.name}>
            <ServiceCategory {...category} reverse={index % 2 === 1} />
          </div>
        ))}
      </div>
      <CtaSection title="Not Sure Which Service to Choose?" description="Tell us what you’d like to refresh or create, and we’ll help you find a suitable Salon Vindy service." />
    </>
  );
}
