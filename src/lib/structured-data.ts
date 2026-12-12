import { siteConfig } from "@/config/site";
import { weekdays } from "@/lib/open-status";

/** schema.org BeautySalon data so Google can show the salon in local results. */
export function getSalonJsonLd() {
  const hours = siteConfig.openingHours;
  const url = siteConfig.siteUrl;

  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${url}/#salon`,
    name: siteConfig.name,
    url,
    description: siteConfig.description,
    telephone: "+94742159991",
    image: `${url}/assets/landing-image.jpg`,
    logo: `${url}/assets/logo-removebg.png`,
    priceRange: siteConfig.priceRange,
    currenciesAccepted: "LKR",
    geo: { "@type": "GeoCoordinates", latitude: siteConfig.geo.latitude, longitude: siteConfig.geo.longitude },
    hasMap: siteConfig.directionsUrl,
    address: {
      "@type": "PostalAddress",
      addressCountry: "LK",
      ...(siteConfig.address ? { streetAddress: siteConfig.address } : {}),
    },
    sameAs: siteConfig.socialProfiles.flatMap((profile) => (profile.url ? [profile.url] : [])),
    ...(hours
      ? {
          openingHoursSpecification: weekdays.flatMap((day) => {
            const time = hours[day];
            return time
              ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${day.charAt(0).toUpperCase()}${day.slice(1)}`, opens: time.open, closes: time.close }]
              : [];
          }),
        }
      : {}),
  };
}

/** Serialises JSON-LD for a <script> tag, escaping "<" to prevent script injection. */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
