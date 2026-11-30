import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

const categories = ["Hair Services", "Facial & Skin Care", "Beauty Services", "Hand & Foot Care"];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-brand">
          <Link href="/" className="footer-logo" aria-label="Salon Vindy home">
            <Image src="/assets/logo-removebg.png" alt="Salon Vindy" width={612} height={408} className="object-contain" />
          </Link>
          <p>{siteConfig.tagline}</p>
          <span>Beauty care, considered with you in mind.</span>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>
          {siteConfig.navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </div>
        <div className="footer-column">
          <h2>Our care</h2>
          {categories.map((category) => <Link key={category} href="/services">{category}</Link>)}
        </div>
        <div className="footer-column footer-contact">
          <h2>Let&apos;s talk</h2>
          <a href={siteConfig.phoneHref}><Phone className="size-4" /> {siteConfig.phoneDisplay}</a>
          <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon className="size-4" /> WhatsApp <ArrowUpRight className="size-3.5" /></a>
          <p>{siteConfig.address ?? "Salon location details coming soon."}</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Salon Vindy. All rights reserved.</p>
        <p>Crafted for beauty, confidence & care.</p>
      </div>
    </footer>
  );
}
