export type SocialPlatform = "facebook" | "instagram" | "tiktok";

export type Weekday = "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";
/** 24-hour "HH:MM" times in Sri Lanka time. null for a day means closed. */
export type OpeningHours = Record<Weekday, { open: string; close: string } | null>;

// Pin of the "Salon Vindy" Google Maps listing: https://maps.app.goo.gl/QTYs3TMVt2wA5dMx6
const geo = { latitude: 7.106885, longitude: 80.0428146 };

/** "00:00" to "24:00" is shown as "Open 24 hours". */
const allDay = { open: "00:00", close: "24:00" };

export const siteConfig = {
  name: "Salon Vindy",
  legalName: "SALON VINDY",
  tagline: "Your Beauty, Our Passion.",
  // Set NEXT_PUBLIC_SITE_URL when the site moves to its own domain.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://salon-vindy.netlify.app",
  description:
    "Professional hair, beauty, bridal makeup, facial, manicure and pedicure services in a welcoming salon setting.",
  phoneDisplay: "074 215 9991",
  phoneHref: "tel:+94742159991",
  whatsappDisplay: "+94 74 215 9991",
  whatsappUrl: "https://wa.me/94742159991",
  // Matches the Google Maps listing (plus code 424V+Q4 Gampaha).
  address: "Nildiyasewana, 3rd Lane, Gampaha 11870" as string | null,
  postalAddress: { streetAddress: "Nildiyasewana, 3rd Lane", addressLocality: "Gampaha", postalCode: "11870", addressCountry: "LK" },
  geo,
  mapEmbedUrl: `https://maps.google.com/maps?q=${geo.latitude},${geo.longitude}+(Salon+Vindy)&z=18&output=embed` as string | null,
  // Opens Google Maps with turn-by-turn directions to the salon.
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${geo.latitude},${geo.longitude}`,
  // Home salon: the owner takes customers at any time, every day.
  openingHours: { monday: allDay, tuesday: allDay, wednesday: allDay, thursday: allDay, friday: allDay, saturday: allDay, sunday: allDay } as OpeningHours | null,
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
