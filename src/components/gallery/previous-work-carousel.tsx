"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { SocialProfileIcon } from "@/components/social/social-profile-icon";
import { siteConfig, type SocialPlatform } from "@/config/site";

type ProjectMedia =
  | { type: "image"; src: string }
  | { type: "video"; src: string; poster: string };

type Project = {
  title: string;
  category: string;
  alt: string;
  media: ProjectMedia;
  socialPlatform: SocialPlatform;
  position?: string;
};

const projects: Project[] = [
  {
    title: "Bridal makeup",
    category: "Bridal",
    alt: "A bride and groom together, showing the bride's makeup and jewellery",
    media: { type: "image", src: "/assets/DSC03562.JPG" },
    socialPlatform: "instagram",
    position: "center 35%",
  },
  {
    title: "A bridal look",
    category: "Bridal",
    alt: "A bride in white bridal attire seated outdoors",
    media: { type: "image", src: "/assets/DSC03713.JPG" },
    socialPlatform: "facebook",
    position: "center 48%",
  },
  {
    title: "An occasion look",
    category: "Makeup",
    alt: "A couple dressed for an occasion, with the woman in a red outfit",
    media: { type: "image", src: "/assets/DSC04762.JPG" },
    socialPlatform: "tiktok",
    position: "center 56%",
  },
  {
    title: "Hair styling",
    category: "Hair",
    alt: "Editorial hair styling with polished curls",
    media: { type: "image", src: "/assets/landing-image.jpg" },
    socialPlatform: "instagram",
    position: "center 32%",
  },
  {
    title: "Fresh skin care",
    category: "Skin care",
    alt: "Professional facial and skin care treatment",
    media: { type: "image", src: "/assets/skin-care.jpg" },
    socialPlatform: "facebook",
    position: "48% center",
  },
  {
    title: "Hair wash & care",
    category: "Hair care",
    alt: "Professional salon hair washing treatment",
    media: { type: "image", src: "/assets/hair-services.jpg" },
    socialPlatform: "instagram",
    position: "center center",
  },
  {
    title: "Foot care",
    category: "Hand & foot care",
    alt: "Relaxing professional foot care treatment",
    media: { type: "image", src: "/assets/foot-care.jpg" },
    socialPlatform: "facebook",
    position: "center center",
  },
];

export function PreviousWorkCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(true);
  const reduceMotion = useReducedMotion();

  const updateControls = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollBack(track.scrollLeft > 4);
    setCanScrollForward(track.scrollLeft < track.scrollWidth - track.clientWidth - 4);
  }, []);

  useEffect(() => {
    updateControls();
    window.addEventListener("resize", updateControls);
    return () => window.removeEventListener("resize", updateControls);
  }, [updateControls]);

  const scroll = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * track.clientWidth * 0.78,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <div className="work-carousel">
      <div className="work-carousel-toolbar">
        <p>Swipe or use the arrows</p>
        <div className="work-carousel-controls" aria-label="Project slideshow controls">
          <button type="button" onClick={() => scroll(-1)} disabled={!canScrollBack} aria-label="Previous projects">
            <ArrowLeft />
          </button>
          <button type="button" onClick={() => scroll(1)} disabled={!canScrollForward} aria-label="Next projects">
            <ArrowRight />
          </button>
        </div>
      </div>

      <div ref={trackRef} className="work-carousel-track" onScroll={updateControls} aria-label="Previous Salon Vindy work">
        {projects.map((project, index) => {
          const socialProfile = siteConfig.socialProfiles.find((profile) => profile.platform === project.socialPlatform);

          return (
            <motion.article
              key={project.title}
              className="work-project"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.2) }}
            >
              <div className="work-project-media">
                {project.media.type === "video" ? (
                  <>
                    <video muted playsInline preload="metadata" poster={project.media.poster}>
                      <source src={project.media.src} />
                    </video>
                    <span className="work-project-play" aria-hidden="true"><Play /></span>
                  </>
                ) : (
                  <Image
                    src={project.media.src}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 640px) 82vw, (max-width: 900px) 44vw, 31vw"
                    style={{ objectPosition: project.position }}
                  />
                )}
                <span className="work-project-number">{String(index + 1).padStart(2, "0")}</span>
                <div className="work-project-caption">
                  <small>{project.category}</small>
                  <h3>{project.title}</h3>
                </div>
              </div>
              {socialProfile?.url && (
                <a
                  className="work-project-social"
                  href={socialProfile.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`See more Salon Vindy looks on ${socialProfile.label}`}
                >
                  <SocialProfileIcon platform={socialProfile.platform} />
                  <span>See more on <strong>{socialProfile.label}</strong></span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              )}
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
