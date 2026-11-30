export type GalleryCategory = "Hair" | "Bridal" | "Makeup" | "Beauty" | "Salon";

export type GalleryImage = {
  src: string;
  alt: string;
  title: string;
  category: GalleryCategory;
  aspect: "portrait" | "tall" | "landscape";
};

export const galleryImages: GalleryImage[] = [
  {
    src: "/assets/landing-image.jpg",
    alt: "Editorial beauty portrait with styled curls and red lipstick",
    title: "Statement beauty",
    category: "Hair",
    aspect: "tall",
  },
  {
    src: "/assets/young-beautiful-stylish-woman-wedding-dress.jpg",
    alt: "Bridal beauty portrait with white flowers",
    title: "Soft bridal elegance",
    category: "Bridal",
    aspect: "portrait",
  },
  {
    src: "/assets/person-vindy.jpeg",
    alt: "Salon Vindy beauty professional in branded uniform",
    title: "The Vindy touch",
    category: "Salon",
    aspect: "tall",
  },
  {
    src: "/assets/young-beautiful-stylish-woman-wedding-dress (1).jpg",
    alt: "Bridal makeup portrait with elegant updo and white flowers",
    title: "Modern occasion beauty",
    category: "Makeup",
    aspect: "portrait",
  },
];

export const galleryCategories = ["All", "Hair", "Bridal", "Makeup", "Salon"] as const;
