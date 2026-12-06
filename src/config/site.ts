export type SocialPlatform = "facebook" | "instagram" | "tiktok";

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
  mapEmbedUrl: "https://maps.google.com/maps?q=7.1058175,80.0427488+(Salon+Vindy)&z=18&output=embed" as string | null,
  // Shared across the social strip, latest looks carousel, and footer. Instagram is awaiting a confirmed profile.
  socialProfiles: [
    { platform: "instagram" as SocialPlatform, label: "Instagram", handle: "Salon Vindy", url: "https://www.instagram.com" as string | null },
    { platform: "facebook" as SocialPlatform, label: "Facebook", handle: "Salon Vindy", url: "https://www.facebook.com/share/1GMcMoat7m/?mibextid=wwXIfr" as string | null },
    { platform: "tiktok" as SocialPlatform, label: "TikTok", handle: "@vindy__gamage", url: "https://www.tiktok.com/@vindy__gamage" as string | null },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About & Contact", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Special Offers", href: "/offers" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
