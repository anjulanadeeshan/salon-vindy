export type ServiceCategory =
  | "Hair Services"
  | "Facial & Skin Care"
  | "Beauty Services"
  | "Hand & Foot Care";

export type Service = {
  name: string;
  category: ServiceCategory;
  description: string;
};

export const serviceCategories: Array<{
  name: ServiceCategory;
  introduction: string;
  image: string;
  imageAlt: string;
}> = [
  {
    name: "Hair Services",
    introduction:
      "Thoughtful cuts, colour and care designed around your hair, your routine and the finish you love.",
    image: "/assets/landing-image.jpg",
    imageAlt: "Editorial portrait featuring glossy styled curls",
  },
  {
    name: "Facial & Skin Care",
    introduction:
      "Refreshing facial care that leaves your skin feeling clean, comfortable and beautifully looked after.",
    image: "/assets/young-beautiful-stylish-woman-wedding-dress.jpg",
    imageAlt: "Editorial beauty portrait with soft natural makeup",
  },
  {
    name: "Beauty Services",
    introduction:
      "Polished finishing touches and occasion makeup, tailored to the look you want to create.",
    image: "/assets/young-beautiful-stylish-woman-wedding-dress (1).jpg",
    imageAlt: "Editorial bridal makeup and hair portrait",
  },
  {
    name: "Hand & Foot Care",
    introduction:
      "Unhurried manicure and pedicure care for a neat finish and a welcome moment of self-care.",
    image: "/assets/person-vindy.jpeg",
    imageAlt: "Salon Vindy beauty professional in branded uniform",
  },
];

export const services: Service[] = [
  { name: "Haircuts & Styling", category: "Hair Services", description: "A personalised cut and polished finish shaped to suit your look and everyday routine." },
  { name: "Hair Coloring", category: "Hair Services", description: "Considered colour services created to refresh, enrich or transform your hair." },
  { name: "Hair Treatments", category: "Hair Services", description: "Targeted care to help hair feel softer, smoother and beautifully conditioned." },
  { name: "Keratin Treatment", category: "Hair Services", description: "A smoothing treatment for more manageable hair and a refined, glossy finish." },
  { name: "Hair Relaxing", category: "Hair Services", description: "Professional relaxing care tailored to your hair and your preferred result." },
  { name: "Hair Straightening", category: "Hair Services", description: "Sleek styling and straightening for a smooth, elegant finish." },
  { name: "Hydra Facial", category: "Facial & Skin Care", description: "A refreshing facial experience focused on cleansing, hydration and a fresh-looking glow." },
  { name: "Facial Treatments", category: "Facial & Skin Care", description: "Thoughtful facial care selected around how your skin feels and the results you want." },
  { name: "Clean-up", category: "Facial & Skin Care", description: "A focused cleanse that helps skin feel clear, refreshed and comfortably cared for." },
  { name: "Eyebrow Shaping", category: "Beauty Services", description: "Careful shaping that brings definition and balance to your natural brows." },
  { name: "Threading", category: "Beauty Services", description: "Precise hair removal for a clean, smooth and polished result." },
  { name: "Bridal & Party Makeup", category: "Beauty Services", description: "Occasion-ready makeup designed to complement your features, outfit and personal style." },
  { name: "Manicure", category: "Hand & Foot Care", description: "Nail and hand care finished with close attention to shape, neatness and detail." },
  { name: "Pedicure", category: "Hand & Foot Care", description: "Relaxing foot and nail care for a clean, refreshed and beautifully finished result." },
];

export const featuredServices = [
  "Haircuts & Styling",
  "Hair Treatments",
  "Facial Treatments",
  "Bridal & Party Makeup",
  "Manicure",
] as const;
