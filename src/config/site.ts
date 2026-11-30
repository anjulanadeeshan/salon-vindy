export const siteConfig = {
  name: "Salon Vindy",
  legalName: "SALON VINDY",
  tagline: "Your Beauty, Our Passion.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Professional hair, beauty, bridal makeup, facial, manicure and pedicure services in a welcoming salon setting.",
  phoneDisplay: "074 215 9991",
  phoneHref: "tel:+94742159991",
  whatsappDisplay: "+94 74 215 9991",
  whatsappUrl: "https://wa.me/94742159991",
  address: null as string | null,
  mapEmbedUrl: null as string | null,
  facebookUrl: null as string | null,
  tiktokUrl: null as string | null,
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    { label: "Special Offers", href: "/offers" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
