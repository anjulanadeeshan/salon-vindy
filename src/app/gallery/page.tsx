import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: "Our Gallery",
  description: "See before-and-after makeup and hair photos, alongside videos of the finished looks at Salon Vindy.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="gallery-page">
        <div className="section-shell">
          <div className="gallery-page-heading">
            <p className="eyebrow">Our work</p>
            <h1>Beautiful moments,<br /><em>made personal.</em></h1>
            <p>See our latest makeup and hair transformations. Select a video to watch it up close.</p>
          </div>
          <GalleryGrid />
        </div>
      </section>
      <CtaSection />
    </>
  );
}
