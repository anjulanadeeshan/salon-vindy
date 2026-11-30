import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Heart, Scissors, Sparkles, UserRound } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { CtaSection } from "@/components/sections/cta-section";
import { services, featuredServices } from "@/data/services";
import heroBackground from "../../public/assets/landing-cover.png";

export const metadata: Metadata = {
  title: "Luxury Hair & Beauty Salon",
  description: "Discover Salon Vindy’s professional hair, beauty, bridal makeup, facial, manicure and pedicure services.",
};

const serviceImages: Record<string, { src: string; position?: string }> = {
  "Haircuts & Styling": { src: "/assets/landing-image.jpg", position: "center 24%" },
  "Hair Treatments": { src: "/assets/landing-image.jpg", position: "center 75%" },
  "Facial Treatments": { src: "/assets/young-beautiful-stylish-woman-wedding-dress.jpg", position: "center 32%" },
  "Bridal & Party Makeup": { src: "/assets/young-beautiful-stylish-woman-wedding-dress (1).jpg", position: "center 25%" },
  "Manicure": { src: "/assets/person-vindy.jpeg", position: "center 45%" },
};

export default function Home() {
  const featured = featuredServices.map((name) => services.find((service) => service.name === name)).filter(Boolean);

  return (
    <>
      <section className="home-hero">
        <Image
          src={heroBackground}
          alt="Salon Vindy beauty and self-care editorial collage"
          fill
          preload
          sizes="100vw"
          className="hero-background"
        />
        <div className="hero-copy">
          <Reveal className="hero-copy-panel">
            <p className="eyebrow">A refined beauty experience</p>
            <h1><span className="hero-line">Your Beauty,</span><em className="hero-line">Our Passion.</em></h1>
            <p className="hero-description">Discover the art of beauty and self-care at Salon Vindy. Experience professional beauty treatments designed to make you feel confident, refreshed and beautiful.</p>
            <div className="hero-actions">
              <ButtonLink href="/services">Explore Services <ArrowRight className="size-4" /></ButtonLink>
              <ButtonLink href="/contact" variant="outline">Contact Us</ButtonLink>
            </div>
          </Reveal>
          <Link href="#welcome" className="hero-scroll"><ArrowDown className="size-4" /> Scroll to discover</Link>
        </div>
      </section>

      <section id="welcome" className="welcome-section section-shell">
        <Reveal className="welcome-images">
          <div className="welcome-image-main"><Image src="/assets/person-vindy.jpeg" alt="Salon Vindy beauty professional in branded uniform" fill sizes="(max-width: 800px) 80vw, 38vw" /></div>
          <div className="welcome-monogram" aria-hidden="true">SV</div>
        </Reveal>
        <Reveal className="welcome-copy" delay={0.08}>
          <SectionHeading eyebrow="Welcome to Salon Vindy" title="Where Beauty Meets Elegance" />
          <p>Beauty feels most powerful when it still feels like you. At Salon Vindy, every visit begins with listening—then bringing thoughtful technique, care and a polished eye to the look you want.</p>
          <p>From everyday refreshes to the moments you will always remember, our salon is a warm place to pause, feel cared for and leave with renewed confidence.</p>
          <ButtonLink href="/about" variant="text">Discover our approach <ArrowRight className="size-4" /></ButtonLink>
        </Reveal>
      </section>

      <section className="featured-services">
        <div className="section-shell">
          <SectionHeading eyebrow="Our signature care" title="Beauty, thoughtfully tailored" description="A considered edit of our most-loved beauty services, shaped around your needs and your moment." align="center" />
          <div className="featured-service-grid">
            {featured.map((service, index) => service ? (
              <Reveal key={service.name} className={`featured-service featured-service-${index + 1}`} delay={index * 0.05}>
                <Link href="/services">
                  <div className="featured-service-image"><Image src={serviceImages[service.name].src} alt="Editorial beauty presentation" fill sizes="(max-width: 700px) 100vw, 33vw" style={{ objectPosition: serviceImages[service.name].position }} /></div>
                  <div className="featured-service-copy"><span>0{index + 1}</span><h3>{service.name}</h3><p>{service.description}</p><ArrowRight className="size-5" /></div>
                </Link>
              </Reveal>
            ) : null)}
          </div>
          <div className="center-action"><ButtonLink href="/services" variant="outline">View All Services <ArrowRight className="size-4" /></ButtonLink></div>
        </div>
      </section>

      <section className="why-section">
        <div className="why-intro">
          <p className="eyebrow">The Vindy experience</p>
          <h2>Care that feels<br /><em>entirely your own.</em></h2>
          <p>Beautiful results begin with genuine attention. Our approach is personal, welcoming and always centred on how you want to feel.</p>
        </div>
        <div className="why-points">
          {[
            { icon: Heart, title: "Beauty & self-care", text: "A calm moment to reconnect with yourself and enjoy being beautifully cared for." },
            { icon: Scissors, title: "Professional services", text: "Thoughtful beauty services delivered with close attention to every finishing detail." },
            { icon: UserRound, title: "Personal attention", text: "We listen to your preferences and tailor the experience around you." },
            { icon: Sparkles, title: "A warm welcome", text: "An inviting salon experience designed to help you feel comfortable and confident." },
          ].map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} className="why-point" delay={index * 0.06}><span>0{index + 1}</span><Icon /><div><h3>{title}</h3><p>{text}</p></div></Reveal>
          ))}
        </div>
      </section>

      <section className="gallery-preview section-shell">
        <div className="section-row-heading"><SectionHeading eyebrow="The beauty edit" title="Looks to inspire your next visit" /><ButtonLink href="/gallery" variant="text">View Gallery <ArrowRight className="size-4" /></ButtonLink></div>
        <GalleryGrid compact />
      </section>

      <section className="offers-preview">
        <div className="offers-preview-image"><Image src="/assets/young-beautiful-stylish-woman-wedding-dress.jpg" alt="Elegant bridal beauty portrait" fill sizes="(max-width: 800px) 100vw, 45vw" /></div>
        <div className="offers-preview-copy"><p className="eyebrow">Something beautiful is coming</p><h2>Special Offers<br /><em>Coming Soon</em></h2><p>We’re preparing a thoughtful selection of Salon Vindy offers. Follow along or chat with us to hear what’s new.</p><ButtonLink href="/offers" variant="light">Explore Offers <ArrowRight className="size-4" /></ButtonLink></div>
      </section>

      <CtaSection />
    </>
  );
}
