import type { Metadata } from "next";
import Image from "next/image";
import { Heart, Leaf, Sparkles } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "About Us",
  description: "Discover Salon Vindy’s warm, personal approach to professional beauty and self-care.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Our story, your beauty" title="Beauty feels different when it feels like you." description="Salon Vindy is a welcoming place for thoughtful beauty care—where every detail is considered and every look begins with listening." image="/assets/person-vindy.jpeg" imageAlt="Salon Vindy beauty professional in branded uniform" imagePosition="center 22%" />

      <section className="about-intro section-shell">
        <Reveal><SectionHeading eyebrow="An introduction" title="A personal approach to feeling beautiful" /></Reveal>
        <Reveal className="about-intro-copy" delay={0.08}>
          <p className="large-copy">We believe a salon visit should feel less like a routine appointment and more like time set aside for you.</p>
          <p>At Salon Vindy, beauty is never one-size-fits-all. We take the time to understand your preferences, your lifestyle and the feeling you want to take with you when you leave.</p>
        </Reveal>
      </section>

      <section className="story-section">
        <div className="story-image"><Image src="/assets/landing-image.jpg" alt="Editorial portrait showcasing styled hair and makeup" fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
        <Reveal className="story-copy">
          <p className="eyebrow">Our story</p>
          <h2>A salon shaped around genuine care</h2>
          <p>Salon Vindy is built on a simple idea: professional beauty services should be both beautifully finished and warmly personal. Our story is still being written through every conversation, every transformation and every moment of renewed confidence.</p>
          <p>Whether you visit for a fresh style, skin care, occasion makeup or unhurried hand and foot care, the experience is centred on making you feel comfortable, understood and looked after.</p>
        </Reveal>
      </section>

      <section className="philosophy-section section-shell">
        <SectionHeading eyebrow="Our beauty philosophy" title="Care, confidence and the art of being yourself" align="center" />
        <div className="philosophy-grid">
          {[
            { icon: Heart, title: "Personal by nature", text: "We begin with you—your features, your preferences and the way you want to feel." },
            { icon: Sparkles, title: "Refined in every detail", text: "Thoughtful finishing details turn a beauty service into a polished, confidence-giving experience." },
            { icon: Leaf, title: "Self-care with purpose", text: "We make room for calm, comfort and the restorative value of taking time for yourself." },
          ].map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} className="philosophy-card" delay={index * 0.08}><Icon /><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></Reveal>
          ))}
        </div>
      </section>

      <section className="commitment-section">
        <div className="commitment-copy"><p className="eyebrow">Our commitment</p><h2>Beauty care that honours the whole experience</h2><p>We are committed to creating an atmosphere where beauty and self-care feel easy to enjoy. That means listening closely, communicating clearly and giving every service the attention it deserves.</p></div>
        <div className="commitment-image"><Image src="/assets/young-beautiful-stylish-woman-wedding-dress (1).jpg" alt="Elegant bridal makeup and hair portrait" fill sizes="(max-width: 800px) 100vw, 45vw" /></div>
      </section>

      <CtaSection title="Make Time for You" description="From a small refresh to a complete occasion look, we’d love to hear what beauty means to you." />
    </>
  );
}
