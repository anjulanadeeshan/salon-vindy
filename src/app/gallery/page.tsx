import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { PageHero } from "@/components/sections/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore Salon Vindy’s curated hair, bridal, makeup, beauty and salon imagery.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="The beauty edit" title="Inspiration, artistry and elegant detail." description="A curated collection of beauty imagery and Salon Vindy moments to inspire your next look." image="/assets/young-beautiful-stylish-woman-wedding-dress.jpg" imageAlt="Bridal beauty portrait with white flowers" imagePosition="center 28%" />
      <section className="gallery-page section-shell">
        <SectionHeading eyebrow="Explore the collection" title="Beauty in every detail" description="Select a category, then choose any image to open the full-screen viewer." />
        <GalleryGrid />
        <p className="gallery-note">Editorial imagery is presented for beauty inspiration and is not represented as customer work unless identified as Salon Vindy.</p>
      </section>
      <CtaSection title="Inspired for Your Next Look?" description="Share the direction you love and let’s talk about creating a look that feels beautifully your own." />
    </>
  );
}
