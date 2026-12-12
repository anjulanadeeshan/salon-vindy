import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { SocialProfileIcon } from "@/components/social/social-profile-icon";
import { OpenStatus } from "@/components/layout/open-status";

import { serviceCategories } from "@/data/services";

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
            {siteConfig.socialProfiles.filter((profile) => profile.url && profile.platform !== "instagram").map((profile) => (
              <a key={profile.platform} href={profile.url ?? undefined} target="_blank" rel="noreferrer" className="footer-social-link" aria-label={`Salon Vindy on ${profile.label}`}>
                <SocialProfileIcon platform={profile.platform} />
                <span><small>{profile.label}</small><strong>{profile.handle}</strong></span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>
          {siteConfig.navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </div>
        <div className="footer-column">
          <h2>Our care</h2>
          {serviceCategories.map((category) => <Link key={category.name} href={`/services?category=${encodeURIComponent(category.name)}`}>{category.name}</Link>)}
        </div>
        <div className="footer-column footer-contact">
          <h2>Let&apos;s talk</h2>
          <a href={siteConfig.phoneHref}><Phone className="size-4" /> {siteConfig.phoneDisplay}</a>
          <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon className="size-4" /> WhatsApp <ArrowUpRight className="size-3.5" /></a>
          <a href={siteConfig.directionsUrl} target="_blank" rel="noreferrer"><MapPin className="size-4" /> Get directions <ArrowUpRight className="size-3.5" /></a>
          {siteConfig.address && <p>{siteConfig.address}</p>}
          <OpenStatus />
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Salon Vindy. All rights reserved.</p>
        <p>Hair, beauty and self-care.</p>
      </div>
    </footer>
  );
}
