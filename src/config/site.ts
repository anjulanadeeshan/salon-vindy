export const siteConfig = {
  name: "Salon Vindy",
  legalName: "SALON VINDY",
  tagline: "Your Beauty, Our Passion.",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.CONTEXT === "deploy-preview" ||
    process.env.CONTEXT === "branch-deploy"
      ? process.env.DEPLOY_PRIME_URL
      : process.env.URL) ??
    process.env.DEPLOY_PRIME_URL ??
    "http://localhost:3000",
  description:
    "Professional hair, beauty, bridal makeup, facial, manicure and pedicure services in a welcoming salon setting.",
  phoneDisplay: "074 215 9991",
  phoneHref: "tel:+94742159991",
  whatsappDisplay: "+94 74 215 9991",
  whatsappUrl: "https://wa.me/94742159991",
  address: null as string | null,
  mapEmbedUrl: null as string | null,
  facebookUrl: "https://www.facebook.com" as string | null,
  instagramUrl: "https://www.instagram.com" as string | null,
  tiktokUrl: "https://www.tiktok.com" as string | null,
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About & Contact", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Special Offers", href: "/offers" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
