"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);
  const needsSolidBackground = pathname === "/gallery" || pathname === "/services";

  return (
    <header className={`site-header ${scrolled || open || needsSolidBackground ? "site-header-solid" : ""} ${open ? "site-header-open" : ""}`}>
      <div className="nav-shell">
        <Link href="/" className="brand-link" aria-label="Salon Vindy home" onClick={() => setOpen(false)}>
          <span className="brand-logo-wrap">
            <Image src="/assets/logo-removebg.png" alt="Salon Vindy" width={612} height={408} priority className="brand-logo" />
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {siteConfig.navigation.map((item) => (
            <Link key={item.href} href={item.href} className={isActive(item.href) ? "active" : ""} aria-current={isActive(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <a className="nav-whatsapp" href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">
          <WhatsAppIcon className="size-4" />
          <span>WhatsApp</span>
        </a>

        <button type="button" className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close navigation" : "Open navigation"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <div id="mobile-navigation" className={`mobile-nav ${open ? "mobile-nav-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          {siteConfig.navigation.map((item, index) => (
            <Link key={item.href} href={item.href} className={isActive(item.href) ? "active" : ""} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>{item.label}
            </Link>
          ))}
        </nav>
        <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="mobile-contact">
          <WhatsAppIcon className="size-5" /> Chat with Salon Vindy
        </a>
      </div>
    </header>
  );
}
