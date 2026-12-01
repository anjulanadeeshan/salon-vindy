import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SocialProfileIcon } from "@/components/social/social-profile-icon";

export function SocialStrip() {
  const profiles = siteConfig.socialProfiles.filter((profile) => profile.url);

  if (profiles.length === 0) return null;

  return (
    <section className="social-strip" aria-labelledby="social-strip-title">
      <div className="section-shell social-strip-inner">
        <div className="social-strip-copy">
          <p id="social-strip-title">Follow Salon Vindy</p>
          <span>Latest looks, beauty tips and special offers.</span>
        </div>
        <div className="social-strip-links">
          {profiles.map((profile) => (
            <a
              key={profile.platform}
              href={profile.url ?? undefined}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit Salon Vindy on ${profile.label}`}
            >
              <SocialProfileIcon platform={profile.platform} />
              <span><small>{profile.label}</small><strong>{profile.handle}</strong></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
