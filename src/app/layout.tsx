import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { Navbar } from "@/components/layout/navbar";
import { siteConfig } from "@/config/site";
import { getSalonJsonLd, serializeJsonLd } from "@/lib/structured-data";
import "./globals.css";
import "./mobile-shell.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: "Salon Vindy | Your Beauty, Our Passion", template: "%s | Salon Vindy" },
  description: siteConfig.description,
  icons: {
    icon: [{ url: "/assets/logo-removebg.png?v=2", type: "image/png" }],
    shortcut: "/assets/logo-removebg.png?v=2",
    apple: "/assets/logo-removebg.png?v=2",
  },
  openGraph: {
    type: "website", locale: "en_LK", siteName: siteConfig.name,
    title: "Salon Vindy | Your Beauty, Our Passion", description: siteConfig.description,
    images: [{ url: "/assets/landing-image.jpg", width: 1200, height: 1800, alt: "Salon Vindy beauty editorial" }],
  },
  twitter: { card: "summary_large_image", title: "Salon Vindy | Your Beauty, Our Passion", description: siteConfig.description, images: ["/assets/landing-image.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${cormorant.variable}`} data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(getSalonJsonLd()) }} />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <MobileActionBar />
      </body>
    </html>
  );
}
