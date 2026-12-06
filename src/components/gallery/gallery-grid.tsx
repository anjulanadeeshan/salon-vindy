"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play, X, ZoomIn } from "lucide-react";
import { galleryProjects } from "@/data/gallery";

export function GalleryGrid() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoDialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [selected, setSelected] = useState(galleryProjects[0]);

  function openVideo(project: (typeof galleryProjects)[number]) {
    setSelected(project);
    videoDialogRef.current?.showModal();
    const video = videoRef.current;
    if (video) {
      video.src = project.video;
      video.load();
      // Keep the native controls available if the browser blocks playback.
      void video.play().catch(() => {});
    }
  }

  function stopVideo() {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
  }

  return (
    <>
      <div className="gallery-projects">
        {galleryProjects.map((project, index) => (
          <article className="gallery-project" key={project.image}>
            <header><p className="eyebrow">Before &amp; after</p><h2>{project.title}</h2></header>
            <div className="gallery-project-pair">
              <figure className="gallery-photo-figure">
                <button className="gallery-comparison" type="button" aria-label={`Enlarge ${project.title} before and after`} onClick={() => { setSelected(project); dialogRef.current?.showModal(); }}>
                  <Image src={project.image} alt={project.alt} fill sizes="(max-width: 640px) 90vw, 320px" loading={index === 0 ? "eager" : "lazy"} />
                  <span><ZoomIn size={16} /> View full image</span>
                </button>
                <figcaption>Before &amp; after</figcaption>
              </figure>
              <figure>
                <button className="gallery-video-preview" type="button" aria-label={`Play ${project.title}`} aria-haspopup="dialog" onClick={() => openVideo(project)}>
                  <Image src={project.image} alt="" fill sizes="(max-width: 640px) 90vw, (max-width: 900px) 45vw, 33vw" />
                  <span className="gallery-play-icon"><Play size={28} fill="currentColor" /></span>
                  <span className="gallery-play-label">Play video</span>
                </button>
                <figcaption>Watch the transformation</figcaption>
              </figure>
            </div>
          </article>
        ))}
      </div>
      <dialog ref={dialogRef} className="gallery-photo-dialog" aria-label="Before and after photo" onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); dialogRef.current?.close(); } }} onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
        <button type="button" className="gallery-photo-close" aria-label="Close photo" onClick={() => dialogRef.current?.close()}><X /></button>
        <div className="gallery-photo-full"><Image src={selected.image} alt={selected.alt} fill sizes="(max-width: 640px) 90vw, 600px" /></div>
      </dialog>
      <dialog ref={videoDialogRef} className="gallery-video-dialog" aria-labelledby="gallery-video-title" onClose={stopVideo} onCancel={() => videoDialogRef.current?.close()} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); videoDialogRef.current?.close(); } }} onClick={(event) => { if (event.target === event.currentTarget) videoDialogRef.current?.close(); }}>
        <h2 id="gallery-video-title">{selected.title}</h2>
        <button type="button" className="gallery-photo-close" aria-label="Close video" onClick={() => videoDialogRef.current?.close()}><X /></button>
        <video ref={videoRef} controls playsInline preload="none" aria-label={selected.title}>
          Your browser does not support video playback. <a href={selected.video}>Open the video</a>.
        </video>
      </dialog>
    </>
  );
}
