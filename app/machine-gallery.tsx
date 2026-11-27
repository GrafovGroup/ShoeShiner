"use client";

import { useRef, useState, type MouseEvent } from "react";
import styles from "./machine-gallery.module.css";
import { galleryAnchor } from "./gallery-anchor";

export type GalleryPhoto = {
  id?: string;
  src: string;
  thumb?: string;
  alt: string;
  caption: string;
};
export type GalleryVideo = GalleryPhoto & { poster: string };
export type MachineMedia = {
  finishes: GalleryPhoto[];
  sourceUrl?: string;
  installations: GalleryPhoto[];
  videos: GalleryVideo[];
};
type GalleryItem = GalleryPhoto | GalleryVideo;

function isClip(item: GalleryItem): item is GalleryVideo {
  return "poster" in item && typeof item.poster === "string";
}

export function MachineGallery({name, media}: {name: string; media: MachineMedia}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const groups = [
    {id: "finishes", title: "Finishes", items: media.finishes},
    {id: "installations", title: "Installations", items: media.installations},
    {id: "videos", title: "Videos", items: media.videos},
  ].filter(group => group.items.length > 0);
  const items: GalleryItem[] = [...media.finishes, ...media.installations, ...media.videos];
  const current = selected === null ? undefined : items[selected];

  function open(event: MouseEvent<HTMLAnchorElement>, item: GalleryItem) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
    event.preventDefault();
    setSelected(items.indexOf(item));
    dialog.current.showModal();
  }

  function move(step: number) {
    setSelected(index => index === null ? null : (index + step + items.length) % items.length);
  }

  return <section id="gallery" className={styles.gallery} aria-labelledby="gallery-title">
    <header className={styles.heading}>
      <h2 id="gallery-title">{name} gallery</h2>
      <p>Select a photo for a closer look.</p>
      {groups.length > 1 && <nav className={styles.jumpLinks} aria-label="Gallery sections">
        <span>Jump to</span>
        {groups.map(({id, title}) => <a key={id} href={"#" + id}>{title}</a>)}
      </nav>}
    </header>
    {groups.map(({id, title, items: groupItems}) => (
      <section key={id} id={id} tabIndex={-1} className={styles.group} aria-labelledby={id+"-title"}>
        <div className={styles.groupTitle}>
          <h3 id={id+"-title"}>{title}</h3>
          {id === "finishes" && media.sourceUrl &&
            <a className={styles.source} href={media.sourceUrl}>Manufacturer finish guide</a>}
        </div>
        <div>
          <ul className={styles.grid}>
            {groupItems.map((item: GalleryItem) => {
              const isVideo = isClip(item);
              return <li key={item.src}>
                <a id={galleryAnchor(item, id)} className={styles.card} href={item.src} onClick={event => open(event, item)}
                  aria-haspopup="dialog" aria-label={(isVideo ? "Play video: " : "Enlarge photo: ")+item.caption}>
                  <span className={[styles.frame, id === "finishes" && styles.studio].filter(Boolean).join(" ")}>
                    <img src={item.thumb || (isVideo ? item.poster : item.src)} alt={item.alt} loading="lazy" decoding="async" />
                    {isVideo && <span className={styles.play} aria-hidden="true">▶</span>}
                  </span>
                  <span className={styles.caption}>{item.caption}</span>
                </a>
              </li>;
            })}
          </ul>
          {id === "finishes" && <p className={styles.finishNote}>Confirm your preferred finish when requesting a quote.</p>}
        </div>
      </section>
    ))}
    <dialog ref={dialog} className={styles.viewer} aria-labelledby="gallery-viewer-title"
      onClose={event => {
        if (!event.currentTarget.open) setSelected(null);
      }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.current?.close();
      }}
      onKeyDown={event => {
        if (items.length < 2 || event.target instanceof HTMLVideoElement) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <header className={styles.toolbar}>
        <span>{name}</span>
        <form method="dialog"><button type="submit" autoFocus>Close</button></form>
      </header>
      {current && <div aria-live="polite">
        <div className={styles.stage}>
          {isClip(current)
            ? <video key={current.src} src={current.src} poster={current.poster} controls playsInline autoPlay muted aria-label={current.alt} />
            : <img src={current.src} alt={current.alt} />}
        </div>
        <div className={styles.viewerCaption}>
          <h3 id="gallery-viewer-title">{current.caption}</h3>
          {isClip(current) && <p>{current.alt}</p>}
        </div>
      </div>}
      {items.length > 1 && <nav className={styles.controls} aria-label="Gallery controls">
        <button type="button" onClick={() => move(-1)}>Previous</button>
        <span>{(selected ?? 0) + 1} of {items.length}</span>
        <button type="button" onClick={() => move(1)}>Next</button>
      </nav>}
    </dialog>
  </section>;
}
