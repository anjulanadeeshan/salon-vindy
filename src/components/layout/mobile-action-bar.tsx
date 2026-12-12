"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { createWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Sticky bottom bar on phones and tablets: the three things a visitor most wants to do,
 * within thumb reach. Slides away while scrolling down and returns on scroll up.
 */
export function MobileActionBar() {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (Math.abs(delta) < 8) return;
      // Stay visible near the top and bottom of the page.
      const nearBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 80;
      setHidden(delta > 0 && y > 240 && !nearBottom);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`mobile-action-bar${hidden ? " is-hidden" : ""}`} aria-label="Contact Salon Vindy">
      <a href={siteConfig.phoneHref} className="mobile-action">
        <Phone aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={createWhatsAppUrl("Hello Salon Vindy, I would like to make a booking.")}
        target="_blank"
        rel="noreferrer"
        className="mobile-action mobile-action-primary"
      >
        <WhatsAppIcon className="size-5" />
        <span>WhatsApp</span>
      </a>
      <a href={siteConfig.directionsUrl} target="_blank" rel="noreferrer" className="mobile-action">
        <MapPin aria-hidden="true" />
        <span>Directions</span>
      </a>
    </nav>
  );
}
