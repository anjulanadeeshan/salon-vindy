import type { Metadata } from "next";
import Image, { getImageProps, type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Heart, Scissors, Sparkles, UserRound } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { PreviousWorkCarousel } from "@/components/gallery/previous-work-carousel";
import { CtaSection } from "@/components/sections/cta-section";
import { SocialStrip } from "@/components/social/social-strip";
import { services, serviceCategories, type ServiceCategory } from "@/data/services";
import hairServicesImage from "../../public/assets/hair-services.jpg";
import skinCareImage from "../../public/assets/skin-care.jpg";
import footCareImage from "../../public/assets/foot-care.jpg";
import salonOwnerImage from "../../public/assets/person-vindy-removebg-preview.png";
import specialOffersBackground from "../../public/assets/special-offers-bg.png";

export const metadata: Metadata = {
  title: "Luxury Hair & Beauty Salon",
  description: "Explore Salon Vindy's hair, beauty, bridal makeup, facial, manicure and pedicure services.",
};

const serviceGroupVisuals: Record<ServiceCategory, { src: string | StaticImageData; mobileSrc?: string; position: string; alt: string; description: string }> = {
  "Hair Treatments & Colors": { src: hairServicesImage, position: "center center", alt: "Salon hair washing and professional hair care", description: "Hair cutting, colour, oil and conditioning treatments." },
  "Skin & Facial Care": { src: skinCareImage, position: "47% center", alt: "Professional facial and skin care treatment", description: "Facials, clean up, full face threading and eyebrow shaping." },
  "Dressing": { src: "/assets/DSC03562.JPG", mobileSrc: "/assets/DSC04762.JPG", position: "center 35%", alt: "Makeup and hair for a special occasion", description: "Normal dressing with makeup and hair. Saree or outfit draping costs extra." },
  "Hand, Foot & Body Care": { src: footCareImage, position: "center center", alt: "Professional foot care treatment", description: "Manicure, pedicure and waxing care." },
};

export default function Home() {
  const heroAlt = "Salon Vindy beauty and self-care editorial";
  const {
    props: { srcSet: desktopHeroSrcSet },
  } = getImageProps({ src: "/assets/DSC03570.JPG", alt: heroAlt, fill: true, sizes: "100vw" });
  const {
    props: { srcSet: tabletHeroSrcSet },
  } = getImageProps({ src: "/assets/DSC03568.JPG", alt: heroAlt, fill: true, sizes: "100vw" });
  const {
    props: { srcSet: mobileHeroSrcSet, ...mobileHeroProps },
  } = getImageProps({ src: "/assets/DSC03562 - Copy.JPG", alt: heroAlt, fill: true, sizes: "100vw", fetchPriority: "high" });

  return (
    <>
      <section className="home-hero">
        <picture className="hero-picture">
          <source media="(min-width: 901px)" srcSet={desktopHeroSrcSet} />
          <source media="(min-width: 641px)" srcSet={tabletHeroSrcSet} />
          <source media="(max-width: 640px)" srcSet={mobileHeroSrcSet} />
          <img {...mobileHeroProps} alt={heroAlt} className="hero-background" />
        </picture>
        <div className="hero-copy">
          <Reveal className="hero-copy-panel">
            <p className="eyebrow">Beauty care made for you</p>
            <h1><span className="hero-line">Your Beauty,</span>{" "}<em className="hero-line">Our Passion.</em></h1>
            <p className="hero-description">Visit Salon Vindy for professional hair, skin, makeup, manicure and pedicure services. We are here to help you look and feel your best.</p>
            <div className="hero-actions">
              <ButtonLink href="/services">View Services <ArrowRight className="size-4" /></ButtonLink>
              <ButtonLink href="/about#contact" variant="outline">Contact Us</ButtonLink>
            </div>
          </Reveal>
          <Link href="#service-groups" className="hero-scroll"><ArrowDown className="size-4" /> See our services</Link>
        </div>
      </section>

      <SocialStrip />

      <section id="service-groups" className="service-groups service-groups-ivory">
        <div className="section-shell">
          <div className="service-groups-heading">
            <div>
              <p className="eyebrow">Our services</p>
              <h2>Choose your{" "}<br /><em>service.</em></h2>
            </div>
            <ButtonLink href="/services" variant="text">View services &amp; prices <ArrowRight className="size-4" /></ButtonLink>
          </div>

          <div className="service-group-grid">
            {serviceCategories.map((category, index) => {
              const visual = serviceGroupVisuals[category.name];
              const serviceCount = services.filter((service) => service.category === category.name).length;
              const desktopImg = visual.mobileSrc
                ? getImageProps({ src: visual.src, alt: visual.alt, fill: true, sizes: "(max-width: 700px) 100vw, 50vw" })
                : null;
              const mobileImg = visual.mobileSrc
                ? getImageProps({ src: visual.mobileSrc, alt: visual.alt, fill: true, sizes: "100vw" })
                : null;

              return (
                <Reveal key={category.name} className={`service-group-card service-group-card-${index + 1}`} delay={index * 0.06}>
                  <Link href={`/services?category=${encodeURIComponent(category.name)}`}>
                    {desktopImg && mobileImg ? (
                      <picture>
                        <source media="(max-width: 640px)" srcSet={mobileImg.props.srcSet} />
                        <img
                          {...desktopImg.props}
                          alt={visual.alt}
                          style={{ ...desktopImg.props.style, objectFit: "cover", objectPosition: visual.position }}
                        />
                      </picture>
                    ) : (
                      <Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 700px) 100vw, 50vw" style={{ objectPosition: visual.position }} />
                    )}
                    <span className="service-group-shade" aria-hidden="true" />
                    <span className="service-group-meta"><span>0{index + 1}</span><span>{String(serviceCount).padStart(2, "0")} services</span></span>
                    <span className="service-group-content">
                      <span className="service-group-kicker">Salon Vindy services</span>
                      <strong>{category.name}</strong>
                      <span className="service-group-description">{visual.description}</span>
                      <span className="service-group-link">View services <ArrowRight className="size-4" /></span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="why-section why-section-editorial why-section-compact why-section-hide-features-mobile">
        <div className="why-intro">
          <Reveal className="why-intro-copy">
            <p className="eyebrow">Why choose us</p>
            <h2>Friendly care,{" "}<br /><em>made for you.</em></h2>
            <p>We listen to what you want and give you friendly, professional care in a comfortable salon.</p>
            <ButtonLink href="/about" variant="outline">About Us <ArrowRight className="size-4" /></ButtonLink>
          </Reveal>
          <span className="why-portrait-arch" aria-hidden="true" />
          <Reveal className="why-owner-portrait" delay={0.12}>
            <Image
              src={salonOwnerImage}
              alt="Salon Vindy owner and beauty professional"
              fill
              sizes="(max-width: 640px) 62vw, (max-width: 900px) 42vw, 23vw"
            />
          </Reveal>
          <p className="why-owner-caption"><span>Salon Vindy</span>Care in every detail</p>
        </div>
        <div className="why-points">
          {[
            { icon: Heart, title: "Beauty & self-care", text: "Take time to relax, refresh and feel good about yourself." },
            { icon: Scissors, title: "Professional services", text: "We provide careful beauty services with attention to every detail." },
            { icon: UserRound, title: "Personal attention", text: "We listen to your needs and help you choose the right service." },
            { icon: Sparkles, title: "A warm welcome", text: "Enjoy a friendly salon where you can feel relaxed and comfortable." },
          ].map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} className="why-point" delay={index * 0.06}><span>0{index + 1}</span><Icon /><div><h3>{title}</h3><p>{text}</p></div></Reveal>
          ))}
        </div>
      </section>

      <section className="work-preview work-preview-compact">
        <div className="section-shell">
          <div className="work-preview-heading">
            <SectionHeading eyebrow="Our work" title="See our latest looks" />
            <div className="work-preview-intro">
              <p>See a few of the hair, skin, makeup and beauty looks we create at Salon Vindy.</p>
              <ButtonLink href="/gallery" variant="text">View our gallery <ArrowRight className="size-4" /></ButtonLink>
            </div>
          </div>
          <PreviousWorkCarousel />
        </div>
      </section>

      <section className="offers-preview">
        <Image
          src={specialOffersBackground}
          alt="Botanical leaves and beauty portrait"
          fill
          sizes="100vw"
          className="offers-preview-bg"
        />
        <div className="section-shell offers-preview-inner">
          <div className="offers-preview-copy">
            <p className="eyebrow">Special offers</p>
            <h2>We have added{" "}<br /><em>new offers.</em></h2>
            <p>Explore our latest beauty offers and seasonal promotions — view our current deals and book your visit.</p>
            <ButtonLink href="/offers" variant="primary">View Offers <ArrowRight className="size-4" /></ButtonLink>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
