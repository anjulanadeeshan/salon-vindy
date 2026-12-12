export type Offer = {
  title: string;
  description: string;
  terms?: string;
  image?: string;
};

// Add confirmed Salon Vindy promotions here. The page automatically shows a
// polished coming-soon state while this array is empty.
export const offers: Offer[] = [
  {
    title: "25% Off All Services",
    description:
      "Transform your look with 25% off across haircuts, colour & highlights, manicures & pedicures, and facials & skin care.",
    terms: "Schedule your appointment in advance. Call or WhatsApp 074 215 9991 for more details.",
    image: "/assets/promo1.jpg",
  },
  {
    title: "30% Off Nail Polish",
    description:
      "We have a new collection of nail polish colours for you — enjoy 30% off your next nail polish service.",
    terms: "Message us on WhatsApp at 074 215 9991 to book or ask about available shades.",
    image: "/assets/promo2.jpg",
  },
];
