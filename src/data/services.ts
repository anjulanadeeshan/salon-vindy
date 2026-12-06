export type ServiceCategory = "Hair Treatments & Colors" | "Skin & Facial Care" | "Dressing" | "Hand, Foot & Body Care";
export type Service = { name: string; category: ServiceCategory; description: string; subtasks: { label: string; popular?: boolean }[] };
export const serviceCategories: Array<{ name: ServiceCategory; introduction: string; image: string; imageAlt: string }> = [
  { name: "Skin & Facial Care", introduction: "Facials and skin care to help you feel refreshed.", image: "/assets/skin-care.jpg", imageAlt: "Facial skin care" },
  { name: "Hair Treatments & Colors", introduction: "Hair cutting, colour and treatments.", image: "/assets/hair-services.jpg", imageAlt: "Hair care at a salon" },
  { name: "Hand, Foot & Body Care", introduction: "Manicure, pedicure and waxing services.", image: "/assets/foot-care.jpg", imageAlt: "Foot care treatment" },
  { name: "Dressing", introduction: "Makeup and hair for special occasions. Saree or outfit draping costs extra.", image: "/assets/DSC03562.JPG", imageAlt: "Makeup and hair" },
];
export const services: Service[] = [
  { name: "Hydra Facial", category: "Skin & Facial Care", description: "A facial treatment for refreshed skin.", subtasks: [] },
  { name: "Normal Facial", category: "Skin & Facial Care", description: "Facial care for your skin.", subtasks: [] },
  { name: "Gold Facial", category: "Skin & Facial Care", description: "A gold facial treatment.", subtasks: [] },
  { name: "Brightening Facial", category: "Skin & Facial Care", description: "A brightening facial treatment.", subtasks: [] },
  { name: "Clean Up", category: "Skin & Facial Care", description: "A refreshing skin clean up.", subtasks: [] },
  { name: "Full Face Threading", category: "Skin & Facial Care", description: "Full face threading.", subtasks: [] },
  { name: "Eyebrow Shaping", category: "Skin & Facial Care", description: "Eyebrow shaping.", subtasks: [] },
  { name: "Hair Cutting", category: "Hair Treatments & Colors", description: "A haircut suited to your preferred style.", subtasks: [] },
  { name: "Hair Color (One Line)", category: "Hair Treatments & Colors", description: "One-line hair colour.", subtasks: [] },
  { name: "Oil Treatment", category: "Hair Treatments & Colors", description: "An oil treatment for your hair.", subtasks: [] },
  { name: "Conditioning Treatment", category: "Hair Treatments & Colors", description: "A conditioning treatment for your hair.", subtasks: [] },
  { name: "Manicure", category: "Hand, Foot & Body Care", description: "Care for your hands and nails.", subtasks: [] },
  { name: "Pedicure", category: "Hand, Foot & Body Care", description: "Care for your feet and nails.", subtasks: [] },
  { name: "Waxing", category: "Hand, Foot & Body Care", description: "Waxing services. Price starts at LKR 3,500.", subtasks: [] },
  { name: "Normal Dressing (Makeup & Hair)", category: "Dressing", description: "Makeup and hair. Saree or outfit draping is charged separately.", subtasks: [] },
  ...["Straightening", "Rebonding", "Relaxing", "Keratin Treatment"].map((name): Service => ({ name, category: "Hair Treatments & Colors", description: "Price depends on hair length and volume. Please ask us for a quote.", subtasks: [] })),
];
export const featuredServices = ["Hair Cutting", "Oil Treatment", "Normal Facial", "Normal Dressing (Makeup & Hair)", "Manicure"] as const;
