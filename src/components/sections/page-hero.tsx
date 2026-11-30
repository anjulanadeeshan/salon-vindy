import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
};

export function PageHero({ eyebrow, title, description, image, imageAlt, imagePosition = "center" }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="page-hero-image">
        <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 900px) 100vw, 48vw" style={{ objectPosition: imagePosition }} />
        <div className="page-hero-mark" aria-hidden="true">SV</div>
      </div>
    </section>
  );
}
