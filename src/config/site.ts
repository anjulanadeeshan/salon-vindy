export type SocialPlatform = "facebook" | "instagram" | "tiktok";

export type Weekday = "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";
/** 24-hour "HH:MM" times in Sri Lanka time. null for a day means closed. */
export type OpeningHours = Record<Weekday, { open: string; close: string } | null>;

const geo = { latitude: 7.1058175, longitude: 80.0427488 };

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
  // TODO(owner): add the written address, e.g. "No. 12, Main Street, Town".
  address: null as string | null,
  geo,
  mapEmbedUrl: `https://maps.google.com/maps?q=${geo.latitude},${geo.longitude}+(Salon+Vindy)&z=18&output=embed` as string | null,
  // Opens Google Maps with turn-by-turn directions to the salon.
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${geo.latitude},${geo.longitude}`,
  // TODO(owner): confirm opening hours. While null, the site hides the "Open now" status and hours.
  // Example: { monday: { open: "09:00", close: "19:00" }, ..., sunday: null }
  openingHours: null as OpeningHours | null,
  priceRange: "LKR 250 – LKR 6,000",
  // Shared across the social strip, latest looks carousel, and footer.
  // TODO(owner): Instagram stays hidden until the real profile URL is added here.
  socialProfiles: [
    { platform: "instagram" as SocialPlatform, label: "Instagram", handle: "Salon Vindy", url: null as string | null },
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
