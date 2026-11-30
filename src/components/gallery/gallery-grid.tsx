"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { galleryCategories, galleryImages, type GalleryCategory } from "@/data/gallery";

type Filter = GalleryCategory | "All";

export function GalleryGrid({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const visible = galleryImages.filter((image) => filter === "All" || image.category === filter);
  const display = compact ? visible.slice(0, 3) : visible;

  const close = useCallback(() => setSelectedIndex(null), []);
  const previous = useCallback(() => setSelectedIndex((index) => index === null ? null : (index - 1 + display.length) % display.length), [display.length]);
  const next = useCallback(() => setSelectedIndex((index) => index === null ? null : (index + 1) % display.length), [display.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, close, previous, next]);

  return (
    <>
      {!compact ? (
        <div className="gallery-filters" role="group" aria-label="Filter gallery">
          {galleryCategories.map((category) => (
            <button key={category} type="button" onClick={() => { setFilter(category); setSelectedIndex(null); }} className={filter === category ? "active" : ""}>
              {category}
            </button>
          ))}
        </div>
      ) : null}

      <motion.div layout className={`gallery-grid ${compact ? "gallery-grid-compact" : ""}`}>
        <AnimatePresence mode="popLayout">
          {display.map((galleryImage, index) => (
            <motion.button
              layout
              initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              key={`${galleryImage.src}-${galleryImage.title}`}
              type="button"
              className={`gallery-item gallery-${galleryImage.aspect}`}
              onClick={() => setSelectedIndex(index)}
              aria-label={`Open ${galleryImage.title} in image viewer`}
            >
              <Image src={galleryImage.src} alt={galleryImage.alt} fill sizes={compact ? "(max-width: 700px) 100vw, 33vw" : "(max-width: 700px) 100vw, 50vw"} />
              <span className="gallery-overlay">
                <span><small>{galleryImage.category}</small>{galleryImage.title}</span>
                <ZoomIn className="size-5" />
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selectedIndex !== null && display[selectedIndex] ? (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
            <button type="button" className="lightbox-close" onClick={close} aria-label="Close image viewer"><X /></button>
            {display.length > 1 ? <button type="button" className="lightbox-prev" onClick={(event) => { event.stopPropagation(); previous(); }} aria-label="Previous image"><ChevronLeft /></button> : null}
            <motion.div className="lightbox-content" key={display[selectedIndex].src} initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} onClick={(event) => event.stopPropagation()}>
              <Image src={display[selectedIndex].src} alt={display[selectedIndex].alt} fill sizes="90vw" />
              <div className="lightbox-caption"><span>{display[selectedIndex].category}</span><strong>{display[selectedIndex].title}</strong></div>
            </motion.div>
            {display.length > 1 ? <button type="button" className="lightbox-next" onClick={(event) => { event.stopPropagation(); next(); }} aria-label="Next image"><ChevronRight /></button> : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
