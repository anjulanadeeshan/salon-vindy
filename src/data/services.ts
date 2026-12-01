export type ServiceCategory =
  | "Hair Services"
  | "Facial & Skin Care"
  | "Beauty Services"
  | "Hand & Foot Care"
  | "Nail Services";

export type ServiceSubtask = {
  label: string;
  popular?: boolean;
};

export type Service = {
  name: string;
  category: ServiceCategory;
  description: string;
  subtasks: ServiceSubtask[];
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
  {
    name: "Nail Services",
    introduction:
      "Gel polish, nail extensions and custom nail art tailored to your style and occasion.",
    image: "/assets/nail-art.jpg",
    imageAlt: "Custom nail art and gel manicure finish",
  },
];

export const services: Service[] = [
  {
    name: "Haircuts & Styling",
    category: "Hair Services",
    description: "A personalised cut and polished finish shaped to suit your look and everyday routine.",
    subtasks: [
      { label: "Layered Cut & Blow-Dry", popular: true },
      { label: "Trim & Shape" },
      { label: "Event Styling" },
    ],
  },
  {
    name: "Hair Coloring",
    category: "Hair Services",
    description: "Considered colour services created to refresh, enrich or transform your hair.",
    subtasks: [
      { label: "Full Hair Color", popular: true },
      { label: "Root Touch-up" },
      { label: "Highlights & Balayage" },
    ],
  },
  {
    name: "Hair Treatments",
    category: "Hair Services",
    description: "Targeted care to help hair feel softer, smoother and beautifully conditioned.",
    subtasks: [
      { label: "Deep Conditioning Spa", popular: true },
      { label: "Oil & Scalp Massage" },
      { label: "Damage Repair Mask" },
    ],
  },
  {
    name: "Keratin Treatment",
    category: "Hair Services",
    description: "A smoothing treatment for more manageable hair and a refined, glossy finish.",
    subtasks: [
      { label: "Frizz Control Smooth", popular: true },
      { label: "Full Keratin Infusion" },
      { label: "Express Shine Boost" },
    ],
  },
  {
    name: "Hair Relaxing",
    category: "Hair Services",
    description: "Professional relaxing care tailored to your hair and your preferred result.",
    subtasks: [
      { label: "Soft Wave Relaxing", popular: true },
      { label: "Full Length Relaxing" },
      { label: "Root Re-touch" },
    ],
  },
  {
    name: "Hair Straightening",
    category: "Hair Services",
    description: "Sleek styling and straightening for a smooth, elegant finish.",
    subtasks: [
      { label: "Permanent Straightening", popular: true },
      { label: "Sleek Silk Press" },
      { label: "Rebonding Care" },
    ],
  },
  {
    name: "Hydra Facial",
    category: "Facial & Skin Care",
    description: "A refreshing facial experience focused on cleansing, hydration and a fresh-looking glow.",
    subtasks: [
      { label: "Hydra Glow Facial", popular: true },
      { label: "Deep Pore Cleanse" },
      { label: "Soothing Hydration" },
    ],
  },
  {
    name: "Facial Treatments",
    category: "Facial & Skin Care",
    description: "Thoughtful facial care selected around how your skin feels and the results you want.",
    subtasks: [
      { label: "Brightening Facial", popular: true },
      { label: "Acne & Oil Control" },
      { label: "Herbal & Gold Facial" },
    ],
  },
  {
    name: "Clean-up",
    category: "Facial & Skin Care",
    description: "A focused cleanse that helps skin feel clear, refreshed and comfortably cared for.",
    subtasks: [
      { label: "Express Skin Clean-up", popular: true },
      { label: "Blackhead & Pore Care" },
      { label: "Steam & Soothing Mask" },
    ],
  },
  {
    name: "Eyebrow Shaping",
    category: "Beauty Services",
    description: "Careful shaping that brings definition and balance to your natural brows.",
    subtasks: [
      { label: "Natural Arch Shape", popular: true },
      { label: "Brow Tidy & Trim" },
      { label: "Soft Brow Tint" },
    ],
  },
  {
    name: "Threading",
    category: "Beauty Services",
    description: "Precise hair removal for a clean, smooth and polished result.",
    subtasks: [
      { label: "Eyebrows", popular: true },
      { label: "Upper Lip & Chin" },
      { label: "Full Face Threading" },
    ],
  },
  {
    name: "Bridal & Party Makeup",
    category: "Beauty Services",
    description: "Occasion-ready makeup designed to complement your features, outfit and personal style.",
    subtasks: [
      { label: "Bridal Dressing & Makeup", popular: true },
      { label: "Party & Event Makeup" },
      { label: "Hair & Saree Draping" },
    ],
  },
  {
    name: "Manicure",
    category: "Hand & Foot Care",
    description: "Nail and hand care finished with close attention to shape, neatness and detail.",
    subtasks: [
      { label: "Classic Manicure", popular: true },
      { label: "Gel Polish Finish" },
      { label: "Cuticle & Hand Care" },
    ],
  },
  {
    name: "Pedicure",
    category: "Hand & Foot Care",
    description: "Relaxing foot and nail care for a clean, refreshed and beautifully finished result.",
    subtasks: [
      { label: "Classic Pedicure", popular: true },
      { label: "Heel & Scrub Care" },
      { label: "Gel Toe Polish" },
    ],
  },
  {
    name: "Nail Art & Design",
    category: "Nail Services",
    description: "Custom nail art, subtle accents and seasonal designs tailored to your look.",
    subtasks: [
      { label: "Minimalist Nail Art", popular: true },
      { label: "French & Chrome Finish" },
      { label: "Bridal & Event Nail Art" },
    ],
  },
  {
    name: "Nail Extensions & Gel",
    category: "Nail Services",
    description: "Long-lasting gel polish and nail extensions shaped for a neat, polished finish.",
    subtasks: [
      { label: "Gel Nail Polish", popular: true },
      { label: "Soft Gel Extensions" },
      { label: "Gel Removal & Care" },
    ],
  },
];

export const featuredServices = [
  "Haircuts & Styling",
  "Hair Treatments",
  "Facial Treatments",
  "Bridal & Party Makeup",
  "Manicure",
] as const;
