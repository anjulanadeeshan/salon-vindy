const galleryAsset = (name: string) => `/assets/galary/${encodeURIComponent(name)}`;

// Each before-and-after photo is paired with the video of the same finished look.
export const galleryProjects = [
  {
    title: "Makeup & hair · Look 01",
    image: galleryAsset("WhatsApp Image 2026-12-06 at 11.48.08.jpeg"),
    video: galleryAsset("WhatsApp Video 2026-12-06 at 11.48.18.mp4"),
    alt: "Before-and-after makeup comparison with a green embellished outfit",
  },
  {
    title: "Makeup & hair · Look 02",
    image: galleryAsset("WhatsApp Image 2026-12-06 at 11.48.09 (1).jpeg"),
    video: galleryAsset("WhatsApp Video 2026-12-06 at 11.48.18 (1).mp4"),
    alt: "Before-and-after makeup and curled hair comparison with a teal outfit",
  },
  {
    title: "Makeup & hair · Look 03",
    image: galleryAsset("WhatsApp Image 2026-12-06 at 11.48.09.jpeg"),
    video: galleryAsset("WhatsApp Video 2026-12-06 at 11.48.18 (2).mp4"),
    alt: "Before-and-after makeup and hair comparison with a dark green outfit",
  },
];
