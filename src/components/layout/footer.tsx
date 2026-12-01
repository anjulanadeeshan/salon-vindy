import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { FacebookIcon } from "@/components/icons/facebook-icon";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { TikTokIcon } from "@/components/icons/tiktok-icon";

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
          <span>Beauty care made for you.</span>
          <div className="footer-socials">
            {siteConfig.facebookUrl && (
              <a href={siteConfig.facebookUrl} target="_blank" rel="noreferrer" className="footer-social-link" aria-label="Salon Vindy on Facebook">
                <FacebookIcon className="size-4 shrink-0" width={16} height={16} /> <span>Facebook</span>
              </a>
            )}
            {siteConfig.instagramUrl && (
              <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="footer-social-link" aria-label="Salon Vindy on Instagram">
                <InstagramIcon className="size-4 shrink-0" width={16} height={16} /> <span>Instagram</span>
              </a>
            )}
            {siteConfig.tiktokUrl && (
              <a href={siteConfig.tiktokUrl} target="_blank" rel="noreferrer" className="footer-social-link" aria-label="Salon Vindy on TikTok">
                <TikTokIcon className="size-4 shrink-0" width={16} height={16} /> <span>TikTok</span>
              </a>
            )}
          </div>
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
        <p>Hair, beauty and self-care.</p>
      </div>
    </footer>
  );
}
